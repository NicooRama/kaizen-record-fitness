#!/usr/bin/env node
/**
 * Replica del skill /abstract-component:
 * extrae JSX seleccionado de un archivo .tsx hacia un nuevo componente,
 * detecta props y styled-components a mover, y genera un .stories.tsx.
 *
 * Uso:
 *   node client/scripts/abstract-component.js <filePath> <startLine> <endLine> <ComponentName>
 *
 * Ejemplo:
 *   node client/scripts/abstract-component.js \
 *     client/src/trainings/components/TrainingExerciseCard/TrainingExerciseCard.tsx \
 *     112 123 TrainingExerciseHeader
 */

const fs = require("fs");
const path = require("path");

let parser, traverse, t;
try {
    parser = require("@babel/parser");
    traverse = require("@babel/traverse").default;
    t = require("@babel/types");
} catch (err) {
    console.error(
        "Faltan dependencias de Babel. Ejecutá el script desde un contexto que vea client/node_modules (por ejemplo desde la raíz del repo, ya que client/node_modules contiene @babel/parser, traverse y types)."
    );
    process.exit(1);
}

function fail(msg) {
    console.error(`Error: ${msg}`);
    process.exit(1);
}

function parseArgs(argv) {
    const args = argv.slice(2);
    if (args.length < 4) {
        console.error(
            "Uso: node abstract-component.js <filePath> <startLine> <endLine> <ComponentName>"
        );
        process.exit(1);
    }
    const [filePath, startLineStr, endLineStr, componentName] = args;
    const startLine = parseInt(startLineStr, 10);
    const endLine = parseInt(endLineStr, 10);
    if (Number.isNaN(startLine) || Number.isNaN(endLine))
        fail("Líneas inválidas");
    if (!/^[A-Z][A-Za-z0-9]*$/.test(componentName))
        fail("ComponentName debe ser PascalCase");
    return {
        filePath: path.resolve(filePath),
        startLine,
        endLine,
        componentName,
    };
}

function collectPatternNames(node, set) {
    if (!node) return;
    if (t.isIdentifier(node)) set.add(node.name);
    else if (t.isObjectPattern(node)) {
        for (const prop of node.properties) {
            if (t.isObjectProperty(prop)) collectPatternNames(prop.value, set);
            else if (t.isRestElement(prop))
                collectPatternNames(prop.argument, set);
        }
    } else if (t.isArrayPattern(node)) {
        for (const el of node.elements) if (el) collectPatternNames(el, set);
    } else if (t.isAssignmentPattern(node)) {
        collectPatternNames(node.left, set);
    } else if (t.isRestElement(node)) {
        collectPatternNames(node.argument, set);
    }
}

function isStyledTag(node) {
    if (t.isIdentifier(node) && node.name === "styled") return true;
    if (t.isMemberExpression(node)) return isStyledTag(node.object);
    if (t.isCallExpression(node)) return isStyledTag(node.callee);
    return false;
}

function isStyledExpression(node) {
    return t.isTaggedTemplateExpression(node) && isStyledTag(node.tag);
}

const GLOBALS = new Set([
    "React",
    "console",
    "window",
    "document",
    "Math",
    "JSON",
    "Number",
    "Boolean",
    "Array",
    "Object",
    "String",
    "Date",
    "RegExp",
    "Promise",
    "undefined",
    "null",
    "true",
    "false",
    "Infinity",
    "NaN",
]);

function main() {
    const { filePath, startLine, endLine, componentName } = parseArgs(
        process.argv
    );

    if (!fs.existsSync(filePath)) fail(`No existe el archivo: ${filePath}`);
    const code = fs.readFileSync(filePath, "utf8");

    let ast;
    try {
        ast = parser.parse(code, {
            sourceType: "module",
            plugins: ["typescript", "jsx"],
        });
    } catch (err) {
        fail(`No se pudo parsear el archivo: ${err.message}`);
    }

    // 1. Encontrar nodos JSX dentro del rango
    const inRange = [];
    traverse(ast, {
        "JSXElement|JSXFragment"(p) {
            const loc = p.node.loc;
            if (!loc) return;
            if (loc.start.line >= startLine && loc.end.line <= endLine) {
                inRange.push(p);
            }
        },
    });
    if (inRange.length === 0) fail("No hay JSX en las líneas seleccionadas");

    // Top-level: aquellos cuyo ancestro JSX más cercano NO está en inRange
    const inRangeSet = new Set(inRange.map((p) => p.node));
    const topLevel = inRange.filter((p) => {
        let parent = p.parentPath;
        while (parent) {
            if (inRangeSet.has(parent.node)) return false;
            parent = parent.parentPath;
        }
        return true;
    });
    topLevel.sort((a, b) => a.node.start - b.node.start);

    const firstNode = topLevel[0].node;
    const lastNode = topLevel[topLevel.length - 1].node;

    // 2. Función contenedora
    let fnPath = topLevel[0];
    while (fnPath && !fnPath.isFunction()) fnPath = fnPath.parentPath;
    if (!fnPath) fail("La JSX seleccionada no está dentro de una función");

    // 3. Imports y styled-components a nivel módulo
    const importNames = new Map(); // name -> { source, kind, importedName, isType }
    const importDecls = []; // { node, source, names: [...] }
    for (const node of ast.program.body) {
        if (t.isImportDeclaration(node)) {
            const source = node.source.value;
            const isTypeOnly = node.importKind === "type";
            const names = [];
            for (const spec of node.specifiers) {
                if (t.isImportDefaultSpecifier(spec)) {
                    importNames.set(spec.local.name, {
                        source,
                        kind: "default",
                        isType: isTypeOnly,
                    });
                    names.push(spec.local.name);
                } else if (t.isImportNamespaceSpecifier(spec)) {
                    importNames.set(spec.local.name, {
                        source,
                        kind: "namespace",
                        isType: isTypeOnly,
                    });
                    names.push(spec.local.name);
                } else {
                    const importedName = t.isIdentifier(spec.imported)
                        ? spec.imported.name
                        : spec.imported.value;
                    importNames.set(spec.local.name, {
                        source,
                        kind: "named",
                        importedName,
                        isType: isTypeOnly || spec.importKind === "type",
                    });
                    names.push(spec.local.name);
                }
            }
            importDecls.push({ node, source, names });
        }
    }

    const styledDefs = new Map(); // name -> { stmt, decl }
    for (const stmt of ast.program.body) {
        if (t.isVariableDeclaration(stmt)) {
            for (const decl of stmt.declarations) {
                if (
                    decl.init &&
                    isStyledExpression(decl.init) &&
                    t.isIdentifier(decl.id)
                ) {
                    styledDefs.set(decl.id.name, { stmt, decl });
                }
            }
        }
    }

    // 4. Rangos de extracción (para detectar bindings locales a lo extraído)
    const extractedRanges = topLevel.map((p) => [p.node.start, p.node.end]);
    const isInExtracted = (node) =>
        extractedRanges.some(
            ([s, e]) => node.start >= s && node.end <= e
        );

    // 5. Determinar styled-components a mover (usados solo en lo extraído)
    const movedStyled = [];
    for (const [name, def] of styledDefs) {
        let usedSomewhere = false;
        let allInside = true;
        traverse(ast, {
            ReferencedIdentifier(rp) {
                if (rp.node.name !== name) return;
                if (rp.node === def.decl.id) return;
                usedSomewhere = true;
                if (!isInExtracted(rp.node)) allInside = false;
            },
            JSXOpeningElement(rp) {
                let n = rp.node.name;
                while (t.isJSXMemberExpression(n)) n = n.object;
                if (!t.isJSXIdentifier(n) || n.name !== name) return;
                usedSomewhere = true;
                if (!isInExtracted(n)) allInside = false;
            },
            JSXClosingElement(rp) {
                let n = rp.node.name;
                while (t.isJSXMemberExpression(n)) n = n.object;
                if (!t.isJSXIdentifier(n) || n.name !== name) return;
                if (!isInExtracted(n)) allInside = false;
            },
        });
        if (usedSomewhere && allInside) movedStyled.push(name);
    }
    const movedStyledSet = new Set(movedStyled);

    // Rangos extraídos + rangos de styled movidos (para considerar locales)
    const movedRanges = movedStyled.map((name) => {
        const def = styledDefs.get(name);
        return [def.stmt.start, def.stmt.end];
    });
    const isInExtractedOrMoved = (node) =>
        isInExtracted(node) ||
        movedRanges.some(([s, e]) => node.start >= s && node.end <= e);

    // 6. Recolectar referencias dentro de extracción + styled movidos
    const collectedRefs = []; // {name, binding}
    function visitForRefs(rootPath, isJsxRoot) {
        rootPath.traverse({
            ReferencedIdentifier(rp) {
                const binding = rp.scope.getBinding(rp.node.name);
                collectedRefs.push({ name: rp.node.name, binding });
            },
            JSXOpeningElement(rp) {
                let name = rp.node.name;
                while (t.isJSXMemberExpression(name)) name = name.object;
                if (t.isJSXIdentifier(name) && /^[A-Z]/.test(name.name)) {
                    const binding = rp.scope.getBinding(name.name);
                    collectedRefs.push({ name: name.name, binding });
                }
            },
            TSTypeReference(rp) {
                let name = rp.node.typeName;
                while (t.isTSQualifiedName(name)) name = name.left;
                if (t.isIdentifier(name)) {
                    const binding = rp.scope.getBinding(name.name);
                    collectedRefs.push({ name: name.name, binding });
                }
            },
        });
        if (isJsxRoot && t.isJSXElement(rootPath.node)) {
            let name = rootPath.node.openingElement.name;
            while (t.isJSXMemberExpression(name)) name = name.object;
            if (t.isJSXIdentifier(name) && /^[A-Z]/.test(name.name)) {
                const binding = rootPath.scope.getBinding(name.name);
                collectedRefs.push({ name: name.name, binding });
            }
        }
    }
    for (const p of topLevel) visitForRefs(p, true);

    // Rastrear paths de los styled movidos para escanearlos
    if (movedStyled.length > 0) {
        traverse(ast, {
            VariableDeclaration(p) {
                if (
                    p.node.declarations.some(
                        (d) =>
                            t.isIdentifier(d.id) && movedStyledSet.has(d.id.name)
                    )
                ) {
                    visitForRefs(p, false);
                }
            },
        });
    }

    // 7. Clasificar
    const propsSet = new Set();
    const importsToBring = [];
    const seen = new Set();
    for (const ref of collectedRefs) {
        const { name, binding } = ref;
        if (seen.has(name)) continue;
        if (GLOBALS.has(name)) {
            seen.add(name);
            continue;
        }
        if (binding && isInExtractedOrMoved(binding.identifier)) {
            seen.add(name);
            continue;
        }
        if (importNames.has(name)) {
            importsToBring.push({ name, info: importNames.get(name) });
            seen.add(name);
            continue;
        }
        if (movedStyledSet.has(name)) {
            seen.add(name);
            continue;
        }
        if (styledDefs.has(name)) {
            console.warn(
                `[warn] styled-component '${name}' está usado dentro y fuera del rango. Quedará sin definir en el nuevo archivo (revisar manualmente).`
            );
            seen.add(name);
            continue;
        }
        // Binding a nivel módulo no-import, no-styled (helper, type alias, etc.)
        if (binding && binding.scope.path.isProgram()) {
            console.warn(
                `[warn] '${name}' está declarado a nivel módulo en el archivo fuente y no es importable. Quedará sin definir en el nuevo archivo (revisar manualmente).`
            );
            seen.add(name);
            continue;
        }
        // Binding en función contenedora (o intermedia) → prop
        propsSet.add(name);
        seen.add(name);
    }
    const propsList = Array.from(propsSet).sort();

    // 8. Construir contenido del nuevo componente

    // Imports agrupados por source
    const bySource = new Map();
    for (const { name, info } of importsToBring) {
        if (!bySource.has(info.source)) bySource.set(info.source, []);
        bySource.get(info.source).push({ name, info });
    }

    function renderImport(source, items) {
        const defaults = items.filter((x) => x.info.kind === "default");
        const namespaces = items.filter((x) => x.info.kind === "namespace");
        const named = items.filter((x) => x.info.kind === "named");
        const parts = [];
        if (defaults[0]) parts.push(defaults[0].name);
        if (namespaces[0]) parts.push(`* as ${namespaces[0].name}`);
        if (named.length > 0) {
            const list = named
                .map((n) =>
                    n.info.importedName === n.name
                        ? n.name
                        : `${n.info.importedName} as ${n.name}`
                )
                .join(", ");
            parts.push(`{${list}}`);
        }
        return `import ${parts.join(", ")} from "${source}";`;
    }

    let importsBlock = "";
    // styled-components import si movemos alguno y no lo había
    if (movedStyled.length > 0 && !bySource.has("styled-components")) {
        importsBlock += `import styled from "styled-components";\n`;
    }
    for (const [source, items] of bySource) {
        importsBlock += renderImport(source, items) + "\n";
    }

    // Props interface
    let propsInterface;
    if (propsList.length === 0) {
        propsInterface = `export interface ${componentName}Props {}\n`;
    } else {
        propsInterface =
            `export interface ${componentName}Props {\n` +
            propsList.map((p) => `    ${p}: any;`).join("\n") +
            `\n}\n`;
    }

    // Styled components a mover (texto literal del fuente)
    let movedStyledBlock = "";
    for (const name of movedStyled) {
        const def = styledDefs.get(name);
        movedStyledBlock += code.slice(def.stmt.start, def.stmt.end) + "\n\n";
    }

    // JSX como texto
    let jsxText;
    if (topLevel.length === 1) {
        jsxText = code.slice(firstNode.start, lastNode.end);
    } else {
        const inner = code.slice(firstNode.start, lastNode.end);
        jsxText = `<>\n${inner}\n</>`;
    }
    // Re-indentar a partir de la primera línea (para meter dentro del return)
    const jsxLines = jsxText.split("\n");
    const minIndent = Math.min(
        ...jsxLines
            .slice(1)
            .filter((l) => l.trim().length > 0)
            .map((l) => l.match(/^ */)[0].length)
            .concat([Infinity])
    );
    const baseIndent = Number.isFinite(minIndent) ? minIndent : 0;
    const reindented = jsxLines
        .map((line, i) => {
            if (i === 0) return line;
            if (line.length === 0) return line;
            return "        " + line.slice(Math.min(baseIndent, line.length));
        })
        .join("\n");

    // Función del componente
    let signature;
    if (propsList.length === 0) {
        signature = `() =>`;
    } else {
        signature = `({${propsList.join(", ")}}: ${componentName}Props) =>`;
    }
    const componentBody = `export const ${componentName} = ${signature} {
    return (
        ${reindented}
    );
};
`;

    const newComponentCode =
        importsBlock +
        "\n" +
        propsInterface +
        "\n" +
        movedStyledBlock +
        componentBody;

    // 9. Stories
    const featureMatch = filePath.match(
        /[/\\]src[/\\]([^/\\]+)[/\\]components[/\\]/
    );
    const featureName = featureMatch
        ? featureMatch[1].charAt(0).toUpperCase() + featureMatch[1].slice(1)
        : "Components";

    const storiesArgs = propsList
        .map((p) => `        ${p}: undefined,`)
        .join("\n");
    const storiesCode = `import type {Meta, StoryObj} from '@storybook/react';
import {${componentName}} from './${componentName}';

const meta: Meta<typeof ${componentName}> = {
    title: '${featureName}/${componentName}',
    component: ${componentName},
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
${storiesArgs}
    },
};
`;

    // 10. Editar archivo fuente
    const propsAttr = propsList.map((p) => `${p}={${p}}`).join(" ");
    const usage = `<${componentName}${propsAttr ? " " + propsAttr : ""} />`;

    const edits = [];
    edits.push({ start: firstNode.start, end: lastNode.end, replacement: usage });
    for (const name of movedStyled) {
        const def = styledDefs.get(name);
        let endStripped = def.stmt.end;
        while (
            endStripped < code.length &&
            (code[endStripped] === "\n" || code[endStripped] === "\r")
        )
            endStripped++;
        edits.push({
            start: def.stmt.start,
            end: endStripped,
            replacement: "",
        });
    }
    let lastImportEnd = 0;
    for (const stmt of ast.program.body) {
        if (t.isImportDeclaration(stmt)) lastImportEnd = stmt.end;
    }
    const newImportLine = `\nimport {${componentName}} from "../${componentName}/${componentName}";`;
    edits.push({
        start: lastImportEnd,
        end: lastImportEnd,
        replacement: newImportLine,
    });

    edits.sort((a, b) => b.start - a.start);
    let updated = code;
    for (const edit of edits) {
        updated =
            updated.slice(0, edit.start) +
            edit.replacement +
            updated.slice(edit.end);
    }

    // 11. Escribir
    const sourceParent = path.dirname(path.dirname(filePath));
    const newDir = path.join(sourceParent, componentName);
    const newFile = path.join(newDir, `${componentName}.tsx`);
    const newStories = path.join(newDir, `${componentName}.stories.tsx`);

    if (fs.existsSync(newDir)) {
        fail(`Ya existe el directorio: ${newDir}`);
    }

    fs.mkdirSync(newDir, { recursive: true });
    fs.writeFileSync(newFile, newComponentCode);
    fs.writeFileSync(newStories, storiesCode);
    fs.writeFileSync(filePath, updated);

    const rel = (p) => path.relative(process.cwd(), p);
    console.log("Created:");
    console.log("  " + rel(newFile));
    console.log("  " + rel(newStories));
    console.log("Modified:");
    console.log("  " + rel(filePath));
    console.log();
    console.log(
        `Props detectadas: ${propsList.length ? propsList.join(", ") : "(ninguna)"}`
    );
    console.log(
        `Styled-components movidos: ${
            movedStyled.length ? movedStyled.join(", ") : "(ninguno)"
        }`
    );
    if (propsList.length > 0) {
        console.log(
            "\nNota: las props quedaron tipadas como `any`. Reemplazá los tipos según corresponda."
        );
    }
}

main();

// Interop shim for prismjs, aliased in over the bare `prismjs` specifier
// (see vite.config.ts / .storybook/main.ts).
//
// prismjs/prism.js es CJS y publica el namespace como global (`window.Prism`)
// recién cuando su cuerpo se ejecuta. Sus `components/prism-*.js` son scripts
// sueltos que arrancan con `Prism.languages.x = ...`, o sea que dependen de ese
// global. @lexical/code-prism (vía @consus/react-ui) los importa en cadena:
//
//   import 'prismjs';
//   import 'prismjs/components/prism-clike.js';   // ...y 14 más
//
// En el build de producción, Rolldown envuelve prismjs en un módulo CJS lazy
// (`__commonJS`) y deja la llamada de inicialización para el cuerpo de
// LexicalCodePrism, es decir *después* de los componentes. Los componentes
// corren primero, todavía sin global, y la página muere en el arranque con
// `Uncaught ReferenceError: Prism is not defined`. En dev no se ve porque
// optimizeDeps pre-bundlea todo en un solo scope CJS.
//
// Importar el archivo por path (además de evitar que el alias se matchee a sí
// mismo) fuerza la inicialización en el punto exacto del grafo donde `prismjs`
// se importa, o sea antes de los componentes. La asignación explícita al global
// cubre además el caso worker/SSR, donde prism.js resuelve `_self` a `{}`.
import Prism from 'prismjs/prism.js';

globalThis.Prism = Prism;

export default Prism;

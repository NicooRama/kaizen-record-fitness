import {Static} from "./static.interface";
import {StaticTypeAccessors} from "./static.enums";

export const toName = (staticc?: Static | null) => staticc?.name;

export const byAccessor = (accessor: StaticTypeAccessors) => (staticc: Static) => staticc.type?.accessor === accessor;

export const sameStatic = (a?: Static | null, b?: Static | null) => !!a && !!b && (a._id && b._id ? a._id === b._id : a.name === b.name);

export const includesStatic = (list: Static[] = [], staticc?: Static | null) => list.some(item => sameStatic(item, staticc));

/**
 * El estático como se embebe en otro documento: solo id, nombre y tipo.
 *
 * El listado de estáticos trae además `order`, `description` y timestamps, que
 * la validación del server no acepta dentro de un ejercicio: mandarlos tal cual
 * hace fallar el guardado con "order is not allowed".
 */
export const toStaticRef = (staticc: Static): Static => ({
    ...(staticc._id ? {_id: staticc._id} : {}),
    name: staticc.name,
    ...(staticc.type ? {
        type: {
            ...(staticc.type._id ? {_id: staticc.type._id} : {}),
            name: staticc.type.name,
            accessor: staticc.type.accessor,
        },
    } : {}),
});

export const toStaticRefs = (statics: Static[] = []) => statics.map(toStaticRef);

/** Ordena por `order` y después por nombre, como se cargaron en el backoffice. */
export const byOrderAndName = (a: Static, b: Static) =>
    (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER) || a.name.localeCompare(b.name);

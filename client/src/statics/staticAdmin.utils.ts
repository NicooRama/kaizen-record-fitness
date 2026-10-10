import {Static, StaticType} from "./static.interface";
import {Exercise} from "../exercises/exercise.interface";
import {StaticTypeAccessors} from "./static.enums";

/** Minúsculas y sin tildes, para comparar nombres ("Biceps" y "bíceps" son el mismo). */
export const normalizeName = (name: string) => name.normalize('NFD').replace(/[̀-ͯ]/g, '').trim().toLowerCase();

export const valuesOf = (statics: Static[], accessor: string) =>
    statics.filter(staticc => staticc.type?.accessor === accessor).sort((a, b) => a.name.localeCompare(b.name, 'es'));

export const isDuplicate = (values: Static[], name: string) => values.some(value => normalizeName(value.name) === normalizeName(name));

export const matchesTypeSearch = (type: StaticType, search: string) => {
    const query = normalizeName(search);
    return !query || normalizeName(type.name).includes(query) || normalizeName(type.accessor).includes(query);
};

/**
 * El `accessor` que se propone para un tipo nuevo: el nombre en camelCase y sin
 * tildes ("Tipo de serie" → "tipoDeSerie"). Es la clave que usa el código.
 */
export const toAccessor = (name: string) => normalizeName(name)
    .replace(/[^a-z0-9]+(.)?/g, (_, next: string | undefined) => next ? next.toUpperCase() : '')
    .replace(/^[0-9]+/, '');

/** Qué campos de un ejercicio usan los valores de cada tipo. */
const exerciseFields: Record<string, (exercise: Exercise) => (Static | null | undefined)[]> = {
    [StaticTypeAccessors.group]: exercise => [exercise.group],
    [StaticTypeAccessors.muscle]: exercise => [exercise.mainMuscle],
    [StaticTypeAccessors.secondaryMuscle]: exercise => exercise.secondaryMuscles || [],
    [StaticTypeAccessors.equipment]: exercise => exercise.requiredEquipments || [],
    [StaticTypeAccessors.modality]: exercise => exercise.modalities || [],
    [StaticTypeAccessors.action]: exercise => [exercise.action],
    [StaticTypeAccessors.plan]: exercise => exercise.plans || [],
};

/** Cuántos ejercicios usan el valor: se avisa al eliminarlo (los ejercicios guardan su propia copia). */
export const exercisesUsing = (exercises: Exercise[], staticc: Static) => {
    const fields = exerciseFields[staticc.type?.accessor || ''];
    if (!fields) return 0;
    const name = normalizeName(staticc.name);
    return exercises.filter(exercise => fields(exercise).some(value => value && (value._id === staticc._id || normalizeName(value.name) === name))).length;
};

/** El valor como lo espera el server: nombre y la copia del tipo (sin campos vacíos que la validación rechaza). */
export const newStatic = (name: string, type: StaticType): Static => ({
    name: name.trim(),
    type: {
        ...(type._id ? {_id: type._id} : {}),
        name: type.name,
        accessor: type.accessor,
        ...(type.description ? {description: type.description} : {}),
    },
});

import {Exercise} from "./exercise.interface";
import {Static} from "../statics/static.interface";

/**
 * Filtros del listado de ejercicios.
 *
 * Se guardan por NOMBRE del estático (no por id) para que la URL se lea:
 * `/ejercicios?grupo=Pecho|Espalda&equipo=Mancuernas`. Dentro de un filtro de
 * selección múltiple los valores se suman (alcanza con uno); entre filtros
 * distintos se exigen todos.
 */
export interface ExerciseFilters {
    modality?: string;
    action?: string;
    groups: string[];
    muscles: string[];
    equipments: string[];
}

export type ExerciseFacet = keyof ExerciseFilters;

export type ExerciseSort = 'az' | 'za' | 'recent';

export const emptyFilters: ExerciseFilters = {groups: [], muscles: [], equipments: []};

const names = (statics: Static[] = []) => statics.map(staticc => staticc.name);

const facetValues: Record<ExerciseFacet, (exercise: Exercise) => string[]> = {
    modality: exercise => names(exercise.modalities),
    action: exercise => exercise.action ? [exercise.action.name] : [],
    groups: exercise => exercise.group ? [exercise.group.name] : [],
    muscles: exercise => exercise.mainMuscle ? [exercise.mainMuscle.name] : [],
    equipments: exercise => names(exercise.requiredEquipments),
};

const selectedValues = (filters: ExerciseFilters, facet: ExerciseFacet): string[] => {
    const value = filters[facet];
    if (Array.isArray(value)) return value;
    return value ? [value] : [];
};

const matchesFacet = (exercise: Exercise, filters: ExerciseFilters, facet: ExerciseFacet) => {
    const selected = selectedValues(filters, facet);
    if (selected.length === 0) return true;
    const values = facetValues[facet](exercise);
    return selected.some(value => values.includes(value));
};

const facets = Object.keys(facetValues) as ExerciseFacet[];

/** Si el ejercicio pasa todos los filtros, salvo `except` (para contar las opciones de ese filtro). */
export const matchesFilters = (exercise: Exercise, filters: ExerciseFilters, except?: ExerciseFacet) =>
    facets.every(facet => facet === except || matchesFacet(exercise, filters, facet));

/** Minúsculas y sin tildes: "press banca" encuentra "Press de banca" y "biceps" encuentra "Bíceps". */
export const normalizeText = (text: string) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

export const matchesSearch = (exercise: Exercise, search: string) => {
    const words = normalizeText(search).split(/\s+/).filter(Boolean);
    if (words.length === 0) return true;
    const name = normalizeText(exercise.name);
    return words.every(word => name.includes(word));
};

export const filterExercises = (exercises: Exercise[], filters: ExerciseFilters, search = '') =>
    exercises.filter(exercise => matchesSearch(exercise, search) && matchesFilters(exercise, filters));

/**
 * Cuántos ejercicios habría eligiendo `value` en `facet`, con el resto de los
 * filtros como están. Es el número que muestra cada chip del panel.
 */
export const countForOption = (exercises: Exercise[], filters: ExerciseFilters, facet: ExerciseFacet, value: string, search = '') =>
    exercises.filter(exercise =>
        matchesSearch(exercise, search)
        && matchesFilters(exercise, filters, facet)
        && facetValues[facet](exercise).includes(value)
    ).length;

export const activeFiltersCount = (filters: ExerciseFilters) =>
    facets.reduce((count, facet) => count + selectedValues(filters, facet).length, 0);

/** Los ids de Mongo crecen con la fecha de alta: ordenar por id es ordenar por "más nuevo". */
export const sortExercises = (exercises: Exercise[], sort: ExerciseSort) => {
    const sorted = [...exercises];
    switch (sort) {
        case 'za':
            return sorted.sort((a, b) => b.name.localeCompare(a.name));
        case 'recent':
            return sorted.sort((a, b) => (b._id || '').localeCompare(a._id || ''));
        default:
            return sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
};

export const toggleValue = (values: string[], value: string) =>
    values.includes(value) ? values.filter(item => item !== value) : [...values, value];

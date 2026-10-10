import {Exercise, Media} from "./exercise.interface";
import {Static} from "../statics/static.interface";
import {toStaticRef, toStaticRefs} from "../statics/static.utils";

/** Lo que hay que mostrar de un medio: lo subido al storage antes que la URL original o el archivo recién elegido. */
export const mediaSrc = (media?: Media | string) => {
    if (typeof media === 'string') return media || undefined;
    return media?.storedUrl || media?.url || media?.file || undefined;
};

/**
 * Algunos ejercicios viejos guardan un video como texto suelto
 * (`"https://youtube…"`) en vez de `{url}`. Se normaliza al guardar para no
 * perderlo y para que pase la validación del server.
 */
const toMedia = (media: Media | string): Media => typeof media === 'string' ? {url: media} : media;

export const coverImage = (exercise: Exercise) => mediaSrc(exercise.images?.find(mediaSrc));

/** Músculo principal y secundarios, sin repetir, en ese orden. */
export const exerciseMuscles = (exercise: Exercise): string[] => {
    const names = [exercise.mainMuscle, ...(exercise.secondaryMuscles || [])]
        .filter((muscle): muscle is Static => !!muscle)
        .map(muscle => muscle.name);
    return [...new Set(names)];
};

/** Los primeros `max` y un "+N" con el resto: la tarjeta tiene lugar para dos etiquetas. */
export const shortList = (values: string[], max = 2) =>
    values.length > max ? [...values.slice(0, max), `+${values.length - max}`] : values;

export const joinNames = (statics: Static[] = [], separator = ', ') => statics.map(staticc => staticc.name).join(separator);

export const isOwnExercise = (exercise: Exercise) => !!exercise.userId;

const nonEmpty = (values: string[] = []) => values.map(value => value.trim()).filter(Boolean);

export const hasTechnique = (exercise: Exercise) =>
    nonEmpty(exercise.steps).length > 0
    || nonEmpty(exercise.howTo?.shouldDo).length > 0
    || nonEmpty(exercise.howTo?.shouldNotDo).length > 0;

export const emptyExercise = (): Exercise => ({
    name: '',
    description: '',
    group: null,
    mainMuscle: null,
    secondaryMuscles: [],
    images: [],
    videos: [],
    observations: [],
    plans: [],
    action: null,
    requiredEquipments: [],
    modalities: [],
    tags: [],
    howTo: {shouldDo: [], shouldNotDo: []},
    steps: [],
});

/** Los estáticos del ejercicio reducidos a lo que acepta el server (ver `toStaticRef`). */
export const withStaticRefs = (exercise: Exercise): Exercise => ({
    ...exercise,
    group: exercise.group ? toStaticRef(exercise.group) : null,
    mainMuscle: exercise.mainMuscle ? toStaticRef(exercise.mainMuscle) : null,
    action: exercise.action ? toStaticRef(exercise.action) : null,
    secondaryMuscles: toStaticRefs(exercise.secondaryMuscles),
    requiredEquipments: toStaticRefs(exercise.requiredEquipments),
    modalities: toStaticRefs(exercise.modalities),
    plans: toStaticRefs(exercise.plans),
    tags: toStaticRefs(exercise.tags),
});

/** Saca los renglones vacíos de las listas de texto y normaliza los estáticos antes de guardar. */
export const cleanExercise = (exercise: Exercise): Exercise => ({
    ...withStaticRefs(exercise),
    steps: nonEmpty(exercise.steps),
    observations: nonEmpty(exercise.observations),
    howTo: {
        shouldDo: nonEmpty(exercise.howTo?.shouldDo),
        shouldNotDo: nonEmpty(exercise.howTo?.shouldNotDo),
    },
    images: (exercise.images || []).map(toMedia).filter(media => media.url || media.file || media.storedUrl),
    videos: (exercise.videos || []).map(toMedia).filter(media => media.url || media.file || media.storedUrl),
});

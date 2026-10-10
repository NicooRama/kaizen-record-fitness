import {ExerciseGroup, ExerciseSet, ExerciseUnit, Routine, RoutineDay, RoutineExercise, RoutineType, SetType} from "./routine.interface";
import {Static} from "../statics/static.interface";
import {formatNumber} from "../shared/utils/number.utils";

export const routineTypeLabel = (type: RoutineType) => type === 'daily' ? 'Diaria' : 'Cíclica';

/** Valor interno del chip 'Otro' mientras no se escribió nada. */
export const GOAL_OTHER = '__other__';

/** El valor que se guarda: 'Otro' sin texto es como no haber elegido. */
export const normalizeGoal = (goal: string) => goal === GOAL_OTHER ? '' : goal.trim();

export const goalOptions = ['Hipertrofia', 'Fuerza', 'Resistencia', 'Pérdida de grasa', 'Movilidad'];

export const unitOptions: { value: ExerciseUnit, label: string, short: string, long: string }[] = [
    {value: 'reps', label: 'Reps', short: 'Reps', long: 'Repeticiones'},
    {value: 'seconds', label: 'Seg', short: 'Seg', long: 'Segundos'},
    {value: 'minutes', label: 'Min', short: 'Min', long: 'Minutos'},
];

/**
 * La unidad del ejercicio. Las rutinas anteriores al rediseño no la tienen: se
 * deduce de sus series (si eran por tiempo, segundos; si no, repeticiones).
 */
export const unitOf = (exercise: RoutineExercise): ExerciseUnit =>
    exercise.unit || (exercise.sets.some(set => set.type === 'time') ? 'seconds' : 'reps');

export const unitShortLabel = (unit: ExerciseUnit) => unitOptions.find(option => option.value === unit)?.short || 'Reps';

export const unitLongLabel = (unit: ExerciseUnit) => unitOptions.find(option => option.value === unit)?.long || 'Repeticiones';

const RANGE = /^\d+\s*-\s*\d+$/;
const FAILURE = /^\d*\s*(f|fallo)$/i;

/** El tipo de una serie según la unidad del ejercicio y lo que se escribió en la cantidad. */
export const setTypeFor = (quantity: string, unit: ExerciseUnit): SetType => {
    if (unit !== 'reps') return 'time';
    const value = quantity.trim();
    if (RANGE.test(value)) return 'min-max';
    if (FAILURE.test(value)) return 'failure';
    return 'quantity';
};

export const isValidQuantity = (quantity: string) => {
    const value = (quantity || '').trim();
    return /^\d+(\.\d+)?$/.test(value) || RANGE.test(value) || FAILURE.test(value);
};

/**
 * La cantidad tal como se edita. Las series "al fallo" del formato viejo
 * guardaban solo el número con `type: 'failure'`; se muestran como "10F" para no
 * perder la marca al editar.
 */
export const quantityForInput = (set: ExerciseSet) =>
    set.type === 'failure' && !FAILURE.test(set.quantity || '') ? `${set.quantity || ''}F` : (set.quantity || '');

/** Cómo se lee una serie: "10", "8-12", "F", "10F". */
export const formatQuantity = (set: ExerciseSet) => quantityForInput(set).toUpperCase().replace(/FALLO$/, 'F');

export const setsLine = (sets: ExerciseSet[]) => sets.map(formatQuantity).join(' · ');

export const weightsLine = (sets: ExerciseSet[]) =>
    sets.some(set => set.weight) ? sets.map(set => set.weight ? formatNumber(set.weight) : '—').join(' · ') : '';

export const formatSeconds = (seconds?: number | null) => {
    if (!seconds) return '';
    if (seconds < 60 || seconds % 60 !== 0) return `${seconds} s`;
    return `${seconds / 60} min`;
};

const withAnd = (names: string[]) =>
    names.length <= 1 ? names.join('') : `${names.slice(0, -1).join(', ')} y ${names[names.length - 1]}`;

export const dayExercises = (day: RoutineDay) => day.exerciseGroups.flatMap(group => group.exercises);

/** El nombre del día sale de los grupos musculares de sus ejercicios: "Pecho, Hombros y Tríceps". */
export const dayName = (day: RoutineDay) =>
    withAnd([...new Set(dayExercises(day).map(exercise => exercise.base?.group?.name).filter((name): name is string => !!name))]);

/** "Día 1 · Pecho y Hombros", o "Día 1" si todavía no tiene ejercicios. */
export const dayTitle = (day: RoutineDay, index: number) => {
    const name = dayName(day);
    return name ? `Día ${index + 1} · ${name}` : `Día ${index + 1}`;
};

/** El equipo que hace falta en el día, sin repetir y ordenado. */
export const dayEquipment = (day: RoutineDay): Static[] => {
    const byName = new Map<string, Static>();
    dayExercises(day).forEach(exercise => exercise.base?.requiredEquipments?.forEach(equipment => byName.set(equipment.name, equipment)));
    return [...byName.values()].sort((a, b) => a.name.localeCompare(b.name));
};

export const countExercises = (routine: Routine) => routine.days.reduce((total, day) => total + dayExercises(day).length, 0);

/** "3 días · 14 ejercicios"; con `short`, "3 días · 14 ej.". */
export const routineSummary = (routine: Routine, short = false) => {
    const days = routine.days.length;
    const exercises = countExercises(routine);
    return `${days} ${days === 1 ? 'día' : 'días'} · ${exercises} ${short ? 'ej.' : exercises === 1 ? 'ejercicio' : 'ejercicios'}`;
};

export const serieTypeLabel = (day: RoutineDay) =>
    day.serieType === 'rounds' ? `Rondas × ${day.roundsQuantity || roundsOf(day)}` : 'Convencional';

/** En un día por rondas, cada ejercicio tiene una serie por ronda. */
export const roundsOf = (day: RoutineDay) =>
    day.roundsQuantity || Math.max(0, ...dayExercises(day).map(exercise => exercise.sets.length));

/** "1", "2"… para grupos normales y "1A", "1B"… dentro de una superserie. */
export const exerciseLabel = (group: ExerciseGroup, groupIndex: number, exerciseIndex: number) =>
    group.type === 'superset' && group.exercises.length > 1
        ? `${groupIndex + 1}${String.fromCharCode(65 + exerciseIndex)}`
        : `${groupIndex + 1}`;

export const isOwnRoutine = (routine: Routine) => !!routine.userId;

const normalizeText = (text: string) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/** La búsqueda del listado mira el nombre de la rutina y el de cada ejercicio. */
export const matchesRoutineSearch = (routine: Routine, search: string) => {
    const words = normalizeText(search).split(/\s+/).filter(Boolean);
    if (words.length === 0) return true;
    const haystack = normalizeText([routine.name, ...routine.days.flatMap(day => dayExercises(day).map(exercise => exercise.base?.name || ''))].join(' '));
    return words.every(word => haystack.includes(word));
};

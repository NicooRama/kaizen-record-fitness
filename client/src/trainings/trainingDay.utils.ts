import {NextSet, PerformedSet, TrainingDay, TrainingExercise} from "./training.interface";
import {updateTrainingExercise, withDate} from "./training.utils";
import {withStaticRefs} from "../exercises/exercise.utils";
import {setTypeFor, unitOf} from "../routines/routine.utils";

/**
 * Las ediciones de la pantalla de registro sobre un día, como funciones puras.
 * Cada una devuelve el día nuevo; el autoguardado se encarga de mandarlo.
 */

const mapSets = (day: TrainingDay, exerciseId: string, update: (sets: PerformedSet[], exercise: TrainingExercise) => PerformedSet[]) =>
    updateTrainingExercise(day, exerciseId, exercise => ({...exercise, performedSets: update(exercise.performedSets, exercise)}));

export const updatePerformedSet = (day: TrainingDay, exerciseId: string, setIndex: number, changes: Partial<PerformedSet>) =>
    mapSets(day, exerciseId, sets => sets.map((set, index) => index === setIndex ? {...set, ...changes} : set));

/** Una serie más al final: toma el objetivo de esa posición o, si no hay, el de la última. */
export const addPerformedSet = (day: TrainingDay, exerciseId: string) =>
    mapSets(day, exerciseId, (sets, exercise) => {
        const target = exercise.sets[sets.length] || exercise.sets[exercise.sets.length - 1] || sets[sets.length - 1];
        return [...sets, {quantity: target?.quantity || '', type: target?.type || 'quantity', value: '', weight: null}];
    });

export const removeLastPerformedSet = (day: TrainingDay, exerciseId: string) =>
    mapSets(day, exerciseId, sets => sets.length > 1 ? sets.slice(0, -1) : sets);

/** "Repetir la vez pasada completa": copia reps y kg serie por serie; si la vez pasada tuvo más series, las agrega. */
export const repeatPrevious = (day: TrainingDay, exerciseId: string, previous: PerformedSet[]) =>
    mapSets(day, exerciseId, sets => {
        const length = Math.max(sets.length, previous.length);
        return Array.from({length}, (_, index) => {
            const current = sets[index] || {...(sets[sets.length - 1] || previous[index]), value: '', weight: null};
            const source = previous[index];
            return source ? {...current, value: String(source.value ?? ''), weight: source.weight ?? 0} : current;
        });
    });

export const setNextSet = (day: TrainingDay, exerciseId: string, nextSet: NextSet | null) =>
    updateTrainingExercise(day, exerciseId, exercise => ({...exercise, nextSet}));

export const setObservation = (day: TrainingDay, exerciseId: string, text: string) =>
    updateTrainingExercise(day, exerciseId, exercise => ({...exercise, observations: text ? [text] : []}));

const toWeight = (weight: unknown) => {
    if (weight === '' || weight === null || weight === undefined) return null;
    const number = Number(String(weight).replace(',', '.'));
    return Number.isFinite(number) ? number : null;
};

/**
 * El día como lo espera el server:
 * - la fecha la primera vez que se registra algo;
 * - las repeticiones como texto (así las guarda el modelo) y los kg como número;
 * - el `type` de cada serie: el que ya tenía, o según la unidad si es nueva;
 * - sin `quantity` vacío (la validación no lo acepta);
 * - los estáticos del ejercicio reducidos a lo que acepta la validación.
 */
export const toDayPayload = (day: TrainingDay, now: Date = new Date()): TrainingDay => ({
    ...withDate(day, now),
    exerciseGroups: day.exerciseGroups.map(group => ({
        ...group,
        exercises: group.exercises.map(exercise => {
            const unit = unitOf(exercise);
            return {
                ...exercise,
                base: withStaticRefs(exercise.base),
                observations: (exercise.observations || []).map(text => text.trim()).filter(Boolean),
                performedSets: exercise.performedSets.map(set => {
                    const {quantity, weight, ...rest} = set;
                    const value = String(set.value ?? '').trim();
                    // El tipo que ya tiene la serie se respeta (una "al fallo" vieja guarda solo "10" en la cantidad).
                    const type = set.type || (quantity ? setTypeFor(quantity, unit) : unit === 'reps' ? 'quantity' : 'time');
                    return {
                        ...rest,
                        ...(quantity ? {quantity} : {}),
                        type,
                        value,
                        // Una serie vieja sin el campo se manda igual, sin agregarle un peso vacío.
                        ...(weight === undefined ? {} : {weight: toWeight(weight)}),
                    } as PerformedSet;
                }),
            };
        }),
    })),
});

import {
    addWeek,
    currentWeekIndex,
    currentWeekProgress,
    dayStatus,
    isActive,
    isExerciseDone,
    isSetDone,
    newTraining,
    nextDayIndex,
    previousPerformance,
    suggestedName,
    suggestionsFor,
    weeksOf,
    withDate,
} from "../training.utils";
import {trainingExample, trainingExercise} from "../training.examples";
import {routineExample, systemRoutineExample} from "../../routines/routine.examples";
import {exerciseExample} from "../../exercises/exercise.examples";
import {PerformedSet, Training} from "../training.interface";

describe('training.utils', () => {
    it('weeksOf agrupa los días por la cantidad de días de la rutina, con su índice global', () => {
        const weeks = weeksOf(trainingExample);
        expect(weeks).toHaveLength(2);
        expect(weeks[1].days.map(({index}) => index)).toEqual([2, 3]);
    });

    it('estados de ejercicio y de día', () => {
        expect(isExerciseDone(trainingExample.days[0].exerciseGroups[0].exercises[0])).toBe(true);
        expect(dayStatus(trainingExample.days[0])).toBe('done');
        expect(dayStatus(trainingExample.days[2])).toBe('partial');
        expect(dayStatus(trainingExample.days[3])).toBe('empty');
    });

    it('la semana actual es la última con algo registrado y el próximo día es el primero sin completar', () => {
        expect(currentWeekIndex(trainingExample)).toBe(1);
        expect(nextDayIndex(trainingExample)).toBe(2);
        expect(currentWeekProgress(trainingExample)).toEqual({done: 0, total: 2});
    });

    it('nextDayIndex es undefined cuando todo está completo', () => {
        const allDone: Training = {...trainingExample, days: trainingExample.days.slice(0, 2)};
        expect(nextDayIndex(allDone)).toBeUndefined();
    });

    it('isActive: semana incompleta y usado en el último mes', () => {
        expect(isActive(trainingExample, new Date('2026-10-09'))).toBe(true);
        expect(isActive(trainingExample, new Date('2026-12-09'))).toBe(false);
        expect(isActive({...trainingExample, days: trainingExample.days.slice(0, 2)}, new Date('2026-10-09'))).toBe(false);
    });

    it('addWeek suma una semana vacía con la copia de la rutina', () => {
        const extended = addWeek(trainingExample);
        expect(extended.days).toHaveLength(6);
        const firstNew = extended.days[4];
        expect(dayStatus(firstNew)).toBe('empty');
        expect(firstNew.date).toBeNull();
        expect(firstNew.exerciseGroups[0].exercises[0].performedSets).toHaveLength(4);
        expect(firstNew.exerciseGroups[0].exercises[0]._id).toHaveLength(24);
    });

    it('newTraining copia la rutina limpia (sin userId nulo) y arma la primera semana', () => {
        const fromSystem = newTraining('  Bloque 1 ', systemRoutineExample);
        expect(fromSystem.name).toBe('Bloque 1');
        expect(fromSystem.routine).not.toHaveProperty('userId');
        expect(fromSystem.days).toHaveLength(2);
        expect(newTraining('x', routineExample).routine.userId).toBe('user-1');
    });

    describe('previousPerformance', () => {
        const current = trainingExample.days[2].exerciseGroups[0].exercises[0];

        it('toma el último registro anterior de este entrenamiento', () => {
            const previous = previousPerformance(trainingExample, 2, current);
            expect(previous?.label).toBe('la última semana');
            expect(previous?.performedSets.map(set => set.weight)).toEqual([50, 55, 55]);
            expect(previous?.nextSet).toBe('increase');
        });

        it('en la semana 1 busca en entrenamientos anteriores', () => {
            const firstWeek = trainingExample.days[0].exerciseGroups[0].exercises[0];
            const history = {
                base: exerciseExample,
                exercises: [
                    {_id: 'old', trainingId: '6600a0000000000000000001', observations: [], sets: [], performedSets: [{quantity: '10', type: 'quantity' as const, value: '9', weight: 45}]},
                    {_id: 'future', trainingId: '6800a0000000000000000001', observations: [], sets: [], performedSets: [{quantity: '10', type: 'quantity' as const, value: '9', weight: 99}]},
                    {_id: 'same', trainingId: trainingExample._id, observations: [], sets: [], performedSets: [{quantity: '10', type: 'quantity' as const, value: '9', weight: 77}]},
                ],
            };
            const previous = previousPerformance(trainingExample, 0, firstWeek, history);
            expect(previous?.label).toBe('tu último entrenamiento');
            expect(previous?.performedSets[0].weight).toBe(45);
        });

        it('sin registros previos no hay "última vez"', () => {
            expect(previousPerformance(trainingExample, 0, trainingExercise('x'), null)).toBeUndefined();
        });
    });

    it('suggestionsFor: igual, una menos y dos menos, con los mismos kg (0 si no tuvo carga)', () => {
        expect(suggestionsFor({quantity: '10', type: 'quantity', value: '8', weight: 55}))
            .toEqual([{value: '8', weight: 55}, {value: '7', weight: 55}, {value: '6', weight: 55}]);
        expect(suggestionsFor({quantity: '10', type: 'quantity', value: '2', weight: null})).toEqual([{value: '2', weight: 0}, {value: '1', weight: 0}]);
        expect(suggestionsFor(undefined)).toEqual([]);
    });

    it('withDate pone la fecha la primera vez que se registra algo y después no la cambia', () => {
        const now = new Date('2026-10-09T12:00:00Z');
        expect(withDate(trainingExample.days[3], now).date).toBeNull();
        expect(withDate({...trainingExample.days[2], date: null}, now).date).toBe(now.toISOString());
        expect(withDate(trainingExample.days[2], now).date).toBe('2026-10-05T10:00:00Z');
    });

    it('suggestedName usa el objetivo de la rutina y el mes', () => {
        expect(suggestedName(routineExample, new Date(2026, 9, 9))).toBe('Hipertrofia Octubre 2026');
        expect(suggestedName(systemRoutineExample, new Date(2026, 0, 1))).toBe('Gym Cramer 1 Enero 2026');
    });
});

describe('isSetDone', () => {
    const set = (value: string, weight?: number | null | 'omit'): PerformedSet =>
        ({quantity: '10', type: 'quantity', value, ...(weight === 'omit' ? {} : {weight})});

    it('pide reps y kg; 0 kg cuenta como cargado', () => {
        expect(isSetDone(set('8', 60))).toBe(true);
        expect(isSetDone(set('8', 0))).toBe(true);
        expect(isSetDone(set('8', null))).toBe(false);
        expect(isSetDone(set('', 60))).toBe(false);
    });

    it('las series viejas sin el campo de peso se cuentan con las reps', () => {
        expect(isSetDone(set('8', 'omit'))).toBe(true);
    });
});

import {
    byRecentActivity,
    continueDays,
    formatLongDate,
    formatUpdated,
    missingDaysLabel,
    modifiedLabel,
    nextDayLabel,
    progressLine,
    usedRoutines,
} from "../home.utils";
import {trainingExample} from "../../trainings/training.examples";
import {routineExample, systemRoutineExample} from "../../routines/routine.examples";
import {addWeek} from "../../trainings/training.utils";
import {Training} from "../../trainings/training.interface";

describe('home.utils', () => {
    const now = new Date(2026, 9, 9, 12, 0);

    it('formatLongDate arma "Viernes 9 de octubre"', () => {
        expect(formatLongDate(now)).toBe('Viernes 9 de octubre');
    });

    it('modifiedLabel muestra la hora solo hoy y ayer', () => {
        expect(modifiedLabel(new Date(2026, 9, 9, 8, 42), now)).toBe('modificado hoy, 08:42');
        expect(modifiedLabel(new Date(2026, 9, 8, 21, 5), now)).toBe('modificado ayer, 21:05');
        expect(modifiedLabel(new Date(2026, 9, 7, 9, 0), now)).toBe('modificado hace 2 días');
    });

    it('formatUpdated pasa a fecha corta después de dos semanas, con año si es de otro', () => {
        expect(formatUpdated(new Date(2026, 8, 12), now)).toBe('12 sep');
        expect(formatUpdated(new Date(2025, 4, 30), now)).toBe('30 may 2025');
    });

    it('byRecentActivity ordena por última modificación', () => {
        const old = {...trainingExample, _id: 'a', updatedAt: '2026-01-01T00:00:00Z'};
        const recent = {...trainingExample, _id: 'b', updatedAt: '2026-10-01T00:00:00Z'};
        expect(byRecentActivity([old, recent]).map(training => training._id)).toEqual(['b', 'a']);
    });

    it('continueDays marca el día que sigue, los hechos y los pendientes de la semana', () => {
        const days = continueDays(trainingExample);
        expect(days.map(day => [day.index, day.label, day.state])).toEqual([[2, 'Día 1', 'next'], [3, 'Día 2', 'todo']]);
        expect(days[0].focus).toBeTruthy();
    });

    it('nextDayLabel dice "Continuar" si el día ya tiene algo cargado', () => {
        expect(nextDayLabel(trainingExample)).toMatch(/^Continuar Día 1/);
    });

    it('con la semana completa no hay próximo día y se muestra la última semana', () => {
        const complete: Training = {...trainingExample, days: trainingExample.days.slice(0, 2)};
        expect(nextDayLabel(complete)).toBeUndefined();
        expect(continueDays(complete).map(day => day.state)).toEqual(['done', 'done']);
        expect(missingDaysLabel(complete)).toBeUndefined();
    });

    it('missingDaysLabel lista lo que falta de la semana', () => {
        expect(missingDaysLabel(trainingExample)).toBe('faltan Día 1 y 2');
        const withNewWeek = addWeek({...trainingExample, days: trainingExample.days.slice(0, 2)});
        expect(missingDaysLabel(withNewWeek)).toBe('faltan Día 1 y 2');
    });

    it('progressLine: en curso dice la semana; terminado, cuántas semanas tuvo', () => {
        expect(progressLine(trainingExample, new Date('2026-10-09T12:00:00Z'))).toBe('Semana 2 · faltan Día 1 y 2');
        const complete: Training = {...trainingExample, days: trainingExample.days.slice(0, 2)};
        expect(progressLine(complete, new Date('2026-10-09T12:00:00Z'))).toBe('Finalizado · 1 semana');
        expect(progressLine(trainingExample, new Date('2027-10-09T12:00:00Z'))).toBe('2 semanas');
    });

    it('usedRoutines devuelve las rutinas usadas sin repetir, de la más reciente, y solo las que existen', () => {
        const trainings: Training[] = [
            {...trainingExample, _id: 'a', updatedAt: '2026-01-01T00:00:00Z', routine: systemRoutineExample},
            {...trainingExample, _id: 'b', updatedAt: '2026-10-01T00:00:00Z', routine: routineExample},
            {...trainingExample, _id: 'c', updatedAt: '2026-09-01T00:00:00Z', routine: routineExample},
            {...trainingExample, _id: 'd', updatedAt: '2026-08-01T00:00:00Z', routine: {...routineExample, _id: 'borrada'}},
        ];
        expect(usedRoutines(trainings, [systemRoutineExample, routineExample]).map(routine => routine._id))
            .toEqual([routineExample._id, systemRoutineExample._id]);
        expect(usedRoutines(trainings, [systemRoutineExample, routineExample], 1)).toHaveLength(1);
    });
});

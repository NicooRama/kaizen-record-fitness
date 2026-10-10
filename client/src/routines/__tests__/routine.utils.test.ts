import {
    countExercises,
    dayEquipment,
    dayName,
    dayTitle,
    exerciseLabel,
    formatQuantity,
    formatSeconds,
    isValidQuantity,
    matchesRoutineSearch,
    quantityForInput,
    routineSummary,
    setsLine,
    setTypeFor,
    unitOf,
    weightsLine,
} from "../routine.utils";
import {routineExample} from "../routine.examples";

const [day1, day2] = routineExample.days;

describe('routine.utils', () => {
    it('setTypeFor deriva el tipo de la unidad y de la cantidad', () => {
        expect(setTypeFor('10', 'reps')).toBe('quantity');
        expect(setTypeFor('8-12', 'reps')).toBe('min-max');
        expect(setTypeFor('8 - 12', 'reps')).toBe('min-max');
        expect(setTypeFor('F', 'reps')).toBe('failure');
        expect(setTypeFor('10f', 'reps')).toBe('failure');
        expect(setTypeFor('fallo', 'reps')).toBe('failure');
        expect(setTypeFor('30', 'seconds')).toBe('time');
        expect(setTypeFor('2', 'minutes')).toBe('time');
    });

    it('isValidQuantity', () => {
        ['10', '8-12', 'F', '10F', '2.5'].forEach(value => expect(isValidQuantity(value)).toBe(true));
        ['', ' ', 'diez', '-3', '8-'].forEach(value => expect(isValidQuantity(value)).toBe(false));
    });

    it('las series "al fallo" del formato viejo se editan como 10F', () => {
        expect(quantityForInput({quantity: '10', type: 'failure'})).toBe('10F');
        expect(quantityForInput({quantity: 'F', type: 'failure'})).toBe('F');
        expect(formatQuantity({quantity: '10', type: 'failure'})).toBe('10F');
        expect(formatQuantity({quantity: 'fallo', type: 'failure'})).toBe('F');
    });

    it('unitOf usa la unidad guardada o la deduce de las series', () => {
        expect(unitOf({base: day1.exerciseGroups[0].exercises[0].base, sets: [{quantity: '30', type: 'time'}]})).toBe('seconds');
        expect(unitOf({base: day1.exerciseGroups[0].exercises[0].base, sets: [{quantity: '10', type: 'quantity'}]})).toBe('reps');
        expect(unitOf({base: day1.exerciseGroups[0].exercises[0].base, sets: [], unit: 'minutes'})).toBe('minutes');
    });

    it('dayName junta los grupos musculares sin repetir', () => {
        expect(dayName(day1)).toBe('Pecho y Espalda');
        expect(dayName({...day1, exerciseGroups: []})).toBe('');
        expect(dayTitle(day1, 0)).toBe('Día 1 · Pecho y Espalda');
        expect(dayTitle({...day1, exerciseGroups: []}, 2)).toBe('Día 3');
    });

    it('dayEquipment', () => {
        expect(dayEquipment(day1).map(equipment => equipment.name))
            .toEqual(['Banco plano', 'Barra de dominadas', 'Barra larga', 'Discos', 'Mancuernas']);
    });

    it('resúmenes y líneas de series', () => {
        expect(countExercises(routineExample)).toBe(5);
        expect(routineSummary(routineExample)).toBe('2 días · 5 ejercicios');
        expect(routineSummary(routineExample, true)).toBe('2 días · 5 ej.');
        expect(setsLine(day1.exerciseGroups[0].exercises[0].sets)).toBe('10 · 8 · 8 · 6');
        expect(weightsLine(day1.exerciseGroups[0].exercises[0].sets)).toBe('40 · 45 · 45 · 50');
        expect(weightsLine(day1.exerciseGroups[0].exercises[1].sets)).toBe('');
        expect(formatSeconds(90)).toBe('90 s');
        expect(formatSeconds(120)).toBe('2 min');
        expect(formatSeconds(null)).toBe('');
    });

    it('exerciseLabel numera bloques y letras dentro de la superserie', () => {
        expect(exerciseLabel(day1.exerciseGroups[0], 0, 1)).toBe('1B');
        expect(exerciseLabel(day1.exerciseGroups[1], 1, 0)).toBe('2');
        expect(exerciseLabel(day2.exerciseGroups[0], 0, 0)).toBe('1');
    });

    it('la búsqueda mira el nombre de la rutina y de sus ejercicios, sin tildes', () => {
        expect(matchesRoutineSearch(routineExample, 'hipertrofia')).toBe(true);
        expect(matchesRoutineSearch(routineExample, 'dominadas')).toBe(true);
        expect(matchesRoutineSearch(routineExample, 'sentadilla')).toBe(false);
    });
});

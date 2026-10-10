import {addPerformedSet, removeLastPerformedSet, repeatPrevious, setNextSet, setObservation, toDayPayload, updatePerformedSet} from "../trainingDay.utils";
import {trainingExample} from "../training.examples";
import {NextSet, TrainingDay} from "../training.interface";

const day: TrainingDay = trainingExample.days[2];
const exerciseId = 'w2d1-e1';
const setsOf = (value: TrainingDay) => value.exerciseGroups[0].exercises[0].performedSets;

describe('trainingDay.utils', () => {
    it('updatePerformedSet cambia una sola serie', () => {
        const updated = updatePerformedSet(day, exerciseId, 1, {value: '8', weight: 55});
        expect(setsOf(updated)[1]).toMatchObject({value: '8', weight: 55});
        expect(setsOf(updated)[0]).toEqual(setsOf(day)[0]);
    });

    it('agrega una serie con el objetivo de la última y quita la última sin dejar el ejercicio vacío', () => {
        const added = addPerformedSet(day, exerciseId);
        expect(setsOf(added)).toHaveLength(4);
        expect(setsOf(added)[3]).toMatchObject({quantity: '10', value: '', weight: null});

        let removed = removeLastPerformedSet(day, exerciseId);
        removed = removeLastPerformedSet(removed, exerciseId);
        removed = removeLastPerformedSet(removed, exerciseId);
        expect(setsOf(removed)).toHaveLength(1);
    });

    it('repeatPrevious copia la vez pasada serie por serie y agrega las que falten', () => {
        const previous = [
            {quantity: '10', type: 'quantity' as const, value: '10', weight: 50},
            {quantity: '10', type: 'quantity' as const, value: '8', weight: 55},
            {quantity: '10', type: 'quantity' as const, value: '8', weight: 55},
            {quantity: '10', type: 'quantity' as const, value: '6', weight: 60},
        ];
        const repeated = setsOf(repeatPrevious(day, exerciseId, previous));
        expect(repeated.map(set => `${set.value}x${set.weight}`)).toEqual(['10x50', '8x55', '8x55', '6x60']);
    });

    it('decisión de peso y observación', () => {
        const withNext = setNextSet(day, exerciseId, NextSet.keep);
        expect(withNext.exerciseGroups[0].exercises[0].nextSet).toBe('keep');
        expect(setObservation(day, exerciseId, 'Bajar lento').exerciseGroups[0].exercises[0].observations).toEqual(['Bajar lento']);
        expect(setObservation(day, exerciseId, '').exerciseGroups[0].exercises[0].observations).toEqual([]);
    });

    describe('toDayPayload', () => {
        const now = new Date('2026-10-09T12:00:00Z');

        it('pone la fecha si hay algo registrado y deja los kg como número y la cantidad como texto', () => {
            const edited = updatePerformedSet({...day, date: null}, exerciseId, 1, {value: 8 as any, weight: '57,5' as any});
            const payload = toDayPayload(edited, now);
            expect(payload.date).toBe(now.toISOString());
            expect(setsOf(payload)[1]).toMatchObject({value: '8', weight: 57.5});
            expect(setsOf(payload)[2]).toMatchObject({value: '', weight: null});
        });

        it('no manda cantidades vacías y conserva el tipo que ya tenía la serie', () => {
            const edited = updatePerformedSet(day, exerciseId, 0, {quantity: '', type: 'failure'});
            const set = setsOf(toDayPayload(edited, now))[0];
            expect(set).not.toHaveProperty('quantity');
            expect(set.type).toBe('failure');
        });

        it('descarta observaciones vacías', () => {
            const edited = setObservation(day, exerciseId, '   ');
            expect(toDayPayload(edited, now).exerciseGroups[0].exercises[0].observations).toEqual([]);
        });
    });
});

describe('toDayPayload · series viejas', () => {
    it('no le agrega un peso vacío a una serie que no tenía el campo', () => {
        const legacy = {...day, exerciseGroups: [{...day.exerciseGroups[0], exercises: [{
            ...day.exerciseGroups[0].exercises[0],
            performedSets: [{quantity: '10', type: 'quantity' as const, value: '8'}],
        }]}]};
        const [set] = toDayPayload(legacy).exerciseGroups[0].exercises[0].performedSets;
        expect(set).not.toHaveProperty('weight');
    });
});

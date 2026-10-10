import {estimatedOneRepMax, formatSet, metricValue, NumericSet, personalRecord, progressInLast, toSessions} from "../exercise.progress";
import {exerciseExample, exerciseHistoryExample} from "../exercise.examples";
import {PerformedSet} from "../../trainings/training.interface";

const set = (value: number, weight: number): NumericSet => ({value, weight, quantity: String(value), type: 'quantity'});

describe('exercise.progress', () => {
    const sessions = toSessions(exerciseHistoryExample);

    it('toSessions ordena de la más vieja a la más nueva y calcula máximos y volumen', () => {
        expect(sessions.map(session => session.id)).toEqual(['s1', 's2', 's3', 's4', 's5', 's6']);
        expect(sessions[5].maxWeight).toBe(57.5);
        expect(sessions[5].maxReps).toBe(10);
        expect(sessions[0].volume).toBe(10 * 50 + 10 * 50 + 8 * 50);
    });

    it('toSessions descarta registros sin series hechas o sin fecha', () => {
        const history = {
            base: exerciseExample,
            exercises: [
                {_id: 'empty', updatedAt: '2026-01-01', observations: [], sets: [], performedSets: [set(0, 0)]},
                {_id: 'no-date', observations: [], sets: [], performedSets: [set(10, 20)]},
            ],
        };
        expect(toSessions(history)).toEqual([]);
        expect(toSessions(null)).toEqual([]);
    });

    it('marca como mejor serie la de mayor 1RM estimado', () => {
        // s5: 10×55 (73,3) · 8×57,5 (72,8) · 6×60 (72) → la primera
        expect(sessions[4].bestSetIndex).toBe(0);
        expect(estimatedOneRepMax(set(10, 60))).toBeCloseTo(80);
    });

    it('personalRecord es la serie más pesada y, a igual peso, la de más reps', () => {
        expect(personalRecord(sessions)).toEqual({
            set: expect.objectContaining({value: 6, weight: 60}),
            date: '2026-09-12T10:00:00Z',
            session: expect.objectContaining({date: '2026-09-12T10:00:00Z'}),
        });
        expect(personalRecord([])).toBeNull();
    });

    it('cada sesión sabe en qué entrenamiento y día se registró (para abrirlo desde el récord)', () => {
        const [session] = toSessions({
            base: null,
            exercises: [{_id: 'r1', trainingId: 't1', dayIndex: 4, dayDate: '2026-09-12T10:00:00Z', observations: [], sets: [],
                performedSets: [{quantity: '8', type: 'quantity', value: '8', weight: 65}]}],
        });
        expect(session).toEqual(expect.objectContaining({trainingId: 't1', dayIndex: 4}));
    });

    it('progressInLast compara la primera y la última sesión del período', () => {
        expect(progressInLast(sessions, 90, new Date('2026-10-06'))).toEqual({from: 52.5, to: 57.5, delta: 5});
        expect(progressInLast(sessions, 3, new Date('2026-10-06'))).toBeNull();
    });

    it('metricValue', () => {
        expect(metricValue(sessions[0], 'weight')).toBe(50);
        expect(metricValue(sessions[0], 'reps')).toBe(10);
        expect(metricValue(sessions[0], 'volume')).toBe(1400);
    });

    it('formatSet', () => {
        expect(formatSet(set(10, 57.5))).toBe('10 × 57,5');
        expect(formatSet(set(12, 0))).toBe('12 reps');
        expect(formatSet({...set(30, 0), type: 'time'})).toBe('30 s');
    });
});

describe('toSessions · datos viejos', () => {
    it('usa la fecha del entrenamiento (su ObjectId) si el registro no tiene fecha', () => {
        const sessions = toSessions({
            base: exerciseExample,
            exercises: [{_id: 'x', trainingId: '647531f0d79c1a00081d97b6', observations: [], sets: [], performedSets: [set(4, 65)]}],
        });
        expect(sessions).toHaveLength(1);
        expect(sessions[0].date.slice(0, 10)).toBe('2023-05-29');
    });

    it('convierte las repeticiones que llegan como texto', () => {
        const sessions = toSessions({
            base: exerciseExample,
            exercises: [{_id: 'y', updatedAt: '2024-01-01', observations: [], sets: [], performedSets: [{...set(0, 50), value: '8' as any}, {...set(0, 50), value: '10' as any}]}],
        });
        expect(sessions[0].maxReps).toBe(10);
        expect(personalRecord(sessions)?.set.value).toBe(10);
    });
});

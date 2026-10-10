import {routineValidationSchema} from "../routine.validation";

const base = {name: 'Press de banca plano', requiredEquipments: [], secondaryMuscles: [], images: [], videos: []};

const routine = (overrides: { exercise?: object, set?: object, day?: object } = {}) => ({
    name: 'Hipertrofia AX1',
    goal: 'Hipertrofia',
    type: 'cyclical',
    days: [{
        description: '',
        serieType: 'conventional',
        exerciseGroups: [{
            type: 'normal',
            rest: 90,
            exercises: [{
                base,
                sets: [{quantity: '10', type: 'quantity', ...overrides.set}],
                ...overrides.exercise,
            }],
        }],
        ...overrides.day,
    }],
});

describe('routine.validation', () => {
    it('acepta una rutina sin los campos nuevos (las que ya existen)', () => {
        expect(routineValidationSchema(true).validate(routine()).error).toBeUndefined();
    });

    it('acepta kg por serie, unidad y tempo por ejercicio', () => {
        const result = routineValidationSchema(true).validate(routine({
            set: {weight: 57.5},
            exercise: {unit: 'seconds', tempo: '3-1-1-0'},
        }));
        expect(result.error).toBeUndefined();
    });

    it('acepta los descansos de un día por rondas', () => {
        const result = routineValidationSchema(true).validate(routine({
            day: {serieType: 'rounds', roundsQuantity: 3, restBetweenExercises: 15, restBetweenRounds: 90},
        }));
        expect(result.error).toBeUndefined();
    });

    it('rechaza una unidad desconocida', () => {
        expect(routineValidationSchema(true).validate(routine({exercise: {unit: 'kg'}})).error).toBeDefined();
    });

    it('rechaza un peso negativo', () => {
        expect(routineValidationSchema(true).validate(routine({set: {weight: -5}})).error).toBeDefined();
    });
});

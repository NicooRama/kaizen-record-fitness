import {trainingDaySchema} from "../training.validation";

const base = {name: 'Press de banca plano', requiredEquipments: [], secondaryMuscles: [], images: [], videos: []};

describe('trainingDaySchema', () => {
    const day = {
        date: new Date().toISOString(),
        serieType: 'conventional',
        exerciseGroups: [{
            type: 'normal',
            rest: 60,
            exercises: [{
                base,
                unit: 'reps',
                tempo: '',
                nextSet: 'increase',
                observations: ['Bajar lento'],
                sets: [{quantity: '10', type: 'quantity', weight: 50}],
                performedSets: [{quantity: '10', type: 'quantity', value: '10', weight: 52.5}, {quantity: '10', type: 'quantity', value: '', weight: null}],
            }],
        }],
    };

    it('acepta un día con fecha, series hechas, la decisión de peso y observaciones', () => {
        expect(trainingDaySchema.validate(day).error).toBeUndefined();
    });

    it('rechaza una decisión de peso desconocida', () => {
        const invalid = {...day, exerciseGroups: [{...day.exerciseGroups[0], exercises: [{...day.exerciseGroups[0].exercises[0], nextSet: 'more'}]}]};
        expect(trainingDaySchema.validate(invalid).error).toBeDefined();
    });
});

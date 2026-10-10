import {Exercise} from "./exercise.interface";
import {Static} from "../statics/static.interface";
import {StaticTypeAccessors} from "../statics/static.enums";
import {TrainingExerciseHistory} from "../trainings/training.interface";

/** Datos de ejemplo para stories y tests. */

const staticOf = (accessor: StaticTypeAccessors) => (name: string, _id = `${accessor}-${name}`): Static =>
    ({_id, name, type: {name: accessor, accessor}});

export const groupOf = staticOf(StaticTypeAccessors.group);
export const muscleOf = staticOf(StaticTypeAccessors.muscle);
export const secondaryMuscleOf = staticOf(StaticTypeAccessors.secondaryMuscle);
export const equipmentOf = staticOf(StaticTypeAccessors.equipment);
export const modalityOf = staticOf(StaticTypeAccessors.modality);
export const actionOf = staticOf(StaticTypeAccessors.action);
export const planOf = staticOf(StaticTypeAccessors.plan);

export const exerciseExample: Exercise = {
    _id: '65a000000000000000000001',
    userId: 'user-1',
    name: 'Press de banca plano',
    group: groupOf('Pecho'),
    mainMuscle: muscleOf('Pectoral mayor'),
    secondaryMuscles: [secondaryMuscleOf('Deltoides anterior'), secondaryMuscleOf('Tríceps')],
    images: [{url: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600'}],
    videos: [],
    description: '<p>Ejercicio base para el pecho.</p>',
    observations: ['Calentar con dos series livianas.'],
    plans: [planOf('AX1')],
    action: actionOf('Push'),
    requiredEquipments: [equipmentOf('Barra larga'), equipmentOf('Banco plano'), equipmentOf('Discos')],
    modalities: [modalityOf('Gimnasio')],
    tags: [],
    howTo: {
        shouldDo: ['Pies apoyados y omóplatos hacia atrás.'],
        shouldNotDo: ['Despegar los glúteos del banco.', 'Rebotar la barra en el pecho.'],
    },
    steps: [
        'Alineá la barra: acostado, los ojos tienen que quedar debajo de la barra.',
        'Agarre: codos a ~75°, pulgar rodeando la barra.',
        'Bajá la barra controlada hasta el pecho y empujá.',
    ],
};

export const exerciseWithoutMediaExample: Exercise = {
    ...exerciseExample,
    _id: '65a000000000000000000002',
    userId: null,
    name: 'Dominadas',
    group: groupOf('Espalda'),
    mainMuscle: muscleOf('Dorsal ancho'),
    secondaryMuscles: [secondaryMuscleOf('Bíceps')],
    images: [],
    action: actionOf('Pull'),
    requiredEquipments: [equipmentOf('Barra de dominadas')],
    modalities: [modalityOf('Gimnasio'), modalityOf('Hogar')],
    steps: [],
    howTo: {shouldDo: [], shouldNotDo: []},
};

export const exercisesExample: Exercise[] = [
    exerciseExample,
    exerciseWithoutMediaExample,
    {
        ...exerciseExample,
        _id: '65a000000000000000000003',
        name: 'Aperturas con mancuernas',
        requiredEquipments: [equipmentOf('Mancuernas'), equipmentOf('Banco plano')],
        modalities: [modalityOf('Gimnasio'), modalityOf('Hogar')],
    },
    {
        ...exerciseWithoutMediaExample,
        _id: '65a000000000000000000004',
        name: 'Remo con barra',
        requiredEquipments: [equipmentOf('Barra larga'), equipmentOf('Discos')],
        modalities: [modalityOf('Gimnasio')],
    },
];

const session = (_id: string, updatedAt: string, sets: [number, number][]) => ({
    _id,
    updatedAt,
    observations: [],
    sets: [],
    performedSets: sets.map(([value, weight]) => ({value, weight, quantity: String(value), type: 'quantity' as const})),
});

export const exerciseHistoryExample: TrainingExerciseHistory = {
    base: exerciseExample,
    exercises: [
        session('s1', '2026-07-02T10:00:00Z', [[10, 50], [10, 50], [8, 50]]),
        session('s2', '2026-07-16T10:00:00Z', [[10, 50], [8, 52.5], [8, 52.5]]),
        session('s3', '2026-08-06T10:00:00Z', [[10, 52.5], [8, 55], [8, 55]]),
        session('s4', '2026-08-27T10:00:00Z', [[10, 55], [9, 55], [8, 57.5]]),
        session('s5', '2026-09-12T10:00:00Z', [[10, 55], [8, 57.5], [6, 60]]),
        session('s6', '2026-10-04T10:00:00Z', [[10, 55], [8, 57.5], [8, 57.5], [6, 57.5]]),
    ],
};

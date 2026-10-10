import {
    addExercises,
    addSet,
    changeSerieType,
    duplicateDay,
    duplicateRoutine,
    joinWithNext,
    moveGroup,
    removeExercise,
    removeSet,
    routineIssues,
    setRounds,
    splitGroup,
    toFormRoutine,
    toRoutinePayload,
} from "../routineForm.utils";
import {routineExample, systemRoutineExample} from "../routine.examples";
import {exerciseExample} from "../../exercises/exercise.examples";
import {RoutineDay} from "../routine.interface";

const [day1, day2] = routineExample.days;
const names = (day: RoutineDay) => day.exerciseGroups.map(group => group.exercises.map(exercise => exercise._id).join('+'));

describe('routineForm.utils', () => {
    it('addExercises suma un bloque por ejercicio; en rondas, con una serie por ronda', () => {
        const conventional = addExercises(day1, [exerciseExample]);
        expect(conventional.exerciseGroups).toHaveLength(3);
        expect(conventional.exerciseGroups[2].exercises[0].sets).toHaveLength(4);
        expect(conventional.exerciseGroups[2].exercises[0].unit).toBe('reps');

        const rounds = addExercises(day2, [exerciseExample]);
        expect(rounds.exerciseGroups[2].exercises[0].sets).toHaveLength(3);
    });

    it('removeExercise saca el grupo vacío y deja normal una superserie de uno', () => {
        const withoutB = removeExercise(day1, 'ex-2');
        expect(withoutB.exerciseGroups[0].type).toBe('normal');
        expect(names(removeExercise(day1, 'ex-3'))).toEqual(['ex-1+ex-2']);
    });

    it('joinWithNext arma la superserie y splitGroup la deshace en el mismo lugar', () => {
        const joined = joinWithNext(day1, 'group-1');
        expect(names(joined)).toEqual(['ex-1+ex-2+ex-3']);
        expect(joined.exerciseGroups[0].type).toBe('superset');
        expect(joined.exerciseGroups[0].rest).toBe(60);

        const split = splitGroup(day1, 'group-1');
        expect(names(split)).toEqual(['ex-1', 'ex-2', 'ex-3']);
        expect(split.exerciseGroups.every(group => group.type === 'normal')).toBe(true);
    });

    it('moveGroup reordena bloques', () => {
        expect(names(moveGroup(day1, 'group-2', 'group-1'))).toEqual(['ex-3', 'ex-1+ex-2']);
    });

    it('addSet copia la última serie y removeSet la saca', () => {
        const added = addSet(day1, 'ex-1').exerciseGroups[0].exercises[0].sets;
        expect(added).toHaveLength(5);
        expect(added[4]).toMatchObject({quantity: '6', weight: 50});
        expect(removeSet(day1, 'ex-1', 0).exerciseGroups[0].exercises[0].sets.map(set => set.quantity)).toEqual(['8', '8', '6']);
    });

    it('setRounds ajusta las series de cada ejercicio', () => {
        const five = setRounds(day2, 5);
        expect(five.roundsQuantity).toBe(5);
        expect(five.exerciseGroups.every(group => group.exercises[0].sets.length === 5)).toBe(true);
        expect(setRounds(day2, 1).exerciseGroups[0].exercises[0].sets).toHaveLength(1);
    });

    it('pasar a rondas separa las superseries y ajusta las series', () => {
        const rounds = changeSerieType(day1, 'rounds');
        expect(rounds.serieType).toBe('rounds');
        expect(names(rounds)).toEqual(['ex-1', 'ex-2', 'ex-3']);
        expect(rounds.exerciseGroups.every(group => group.exercises[0].sets.length === 3)).toBe(true);
    });

    it('duplicateDay genera ids nuevos', () => {
        const copy = duplicateDay(day1);
        expect(copy._id).not.toBe(day1._id);
        expect(copy.exerciseGroups[0]._id).not.toBe('group-1');
        expect(copy.exerciseGroups[0].exercises[0]._id).not.toBe('ex-1');
        expect(copy.exerciseGroups[0].exercises[0].base).toBe(day1.exerciseGroups[0].exercises[0].base);
    });

    it('routineIssues avisa días vacíos y series sin cantidad válida', () => {
        expect(routineIssues(routineExample)).toEqual([]);
        const broken = {...routineExample, days: [{...day1, exerciseGroups: []}, addExercises(day2, [exerciseExample])]};
        expect(routineIssues(broken).map(issue => issue.dayIndex)).toEqual([0, 1]);
    });

    it('toRoutinePayload deriva el tipo de cada serie y limpia los campos de rondas', () => {
        const form = toFormRoutine(routineExample);
        const payload = toRoutinePayload(form);
        const [failureSet] = payload.days[0].exerciseGroups[1].exercises[0].sets.slice(-1);
        expect(failureSet).toMatchObject({quantity: '10F', type: 'failure'});
        expect(payload.days[0].exerciseGroups[1].exercises[0].sets[0].type).toBe('min-max');
        expect(payload.days[1].exerciseGroups[1].exercises[0].sets[0].type).toBe('time');
        expect(payload.days[0]).not.toHaveProperty('roundsQuantity');
        expect(payload.days[1]).toMatchObject({roundsQuantity: 3, restBetweenExercises: 15, restBetweenRounds: 90});
    });

    it('duplicateRoutine saca los ids y le pone "Copia de"', () => {
        const copy = duplicateRoutine(systemRoutineExample);
        expect(copy.name).toBe('Copia de Gym Cramer 1');
        expect(copy).not.toHaveProperty('_id');
        expect(copy).not.toHaveProperty('userId');
        expect(copy.days[0]._id).not.toBe('day-1');
    });
});

describe('toRoutinePayload · estáticos', () => {
    it('reduce los estáticos del ejercicio a id, nombre y tipo', () => {
        const withExtras = {
            ...routineExample,
            days: [{
                ...day1,
                exerciseGroups: [{
                    ...day1.exerciseGroups[1],
                    exercises: [{
                        ...day1.exerciseGroups[1].exercises[0],
                        base: {
                            ...exerciseExample,
                            group: {_id: 'g', name: 'Pecho', order: 2, description: 'x', type: {_id: 't', name: 'Grupo', accessor: 'group', createdAt: 'hoy'}} as any,
                        },
                    }],
                }],
            }],
        };
        const base = toRoutinePayload(withExtras).days[0].exerciseGroups[0].exercises[0].base;
        expect(base.group).toEqual({_id: 'g', name: 'Pecho', type: {_id: 't', name: 'Grupo', accessor: 'group'}});
    });
});

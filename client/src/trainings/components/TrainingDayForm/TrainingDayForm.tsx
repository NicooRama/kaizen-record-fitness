import {useCallback, useRef} from 'react';
import {useForm} from 'react-hook-form';
import styled from 'styled-components';
import {Button, Divider} from '@consus/react-ui';
import {NextSet, PerformedSet, TrainingDay, TrainingExercise} from '../../training.interface';
import {clone} from '../../../shared/lib/@consus/js-utils/ObjectUtils';
import {TrainingDayCardHeader} from '../TrainingDayCardHeader/TrainingDayCardHeader';
import {ExerciseFormValues, TrainingExerciseCard} from '../TrainingExerciseCard/TrainingExerciseCard';

interface TrainingDayFormProps {
    day: TrainingDay;
    dayNumber: number;
    previousDays?: TrainingDay[];
    onSubmit: (day: TrainingDay) => Promise<void>;
}

const Container = styled.div`
    display: flex;
    flex-direction: column;
    gap: ${({theme}: any) => theme.spacing.sm}px;
`;

const ExercisesContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: ${({theme}: any) => theme.spacing.xs}px;
`;

const SupersetGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0;
`;

const SaveButtonContainer = styled.div`
    position: sticky;
    bottom: 0;
    padding-bottom: ${({theme}: any) => theme.spacing.md}px;
    background-color: #f7f7f7;
    display: flex;
    flex-direction: column;
    gap: ${({theme}: any) => theme.spacing.md}px;
    z-index: 1;

    button {
        margin-left: auto;
    }
`;

export const TrainingDayForm = ({day, dayNumber, previousDays = [], onSubmit}: TrainingDayFormProps) => {
    const dayRef = useRef<TrainingDay>(clone(day));

    const {handleSubmit, formState: {isSubmitting}} = useForm();

    const getPreviousExercise = (groupIndex: number, exerciseIndex: number): TrainingExercise | undefined => {
        for (const prevDay of previousDays) {
            const group = prevDay.exerciseGroups[groupIndex];
            if (group?.exercises[exerciseIndex]) return group.exercises[exerciseIndex];
        }
        return undefined;
    };

    const handleExerciseChange = useCallback(
        (groupIndex: number, exerciseIndex: number, data: ExerciseFormValues) => {
            const exercise = dayRef.current.exerciseGroups[groupIndex]?.exercises[exerciseIndex];
            if (!exercise) return;

            exercise.performedSets = data.sets.map((set, i) => ({
                ...exercise.sets[i],
                value: Number(set.value) || 0,
                weight: Number(set.weight) || 0,
            })) as PerformedSet[];
            exercise.nextSet = data.nextSet as NextSet;
            exercise.observations = data.observation ? [data.observation] : [];
        },
        [],
    );

    const handleFormSubmit = handleSubmit(async () => {
        await onSubmit(dayRef.current);
    });

    return (
        <form onSubmit={handleFormSubmit}>
            <Container>
                <TrainingDayCardHeader day={day} number={dayNumber}/>
                <ExercisesContainer>
                    {day.exerciseGroups.map((group, groupIndex) => {
                        const isSuperset = group.type === 'superset';
                        const cards = group.exercises.map((exercise, exerciseIndex) => (
                            <TrainingExerciseCard
                                key={exercise._id || `${groupIndex}-${exerciseIndex}`}
                                exercise={exercise}
                                prevExercise={getPreviousExercise(groupIndex, exerciseIndex)}
                                superset={isSuperset ? String(groupIndex) : undefined}
                                onExerciseChange={(data) => handleExerciseChange(groupIndex, exerciseIndex, data)}
                            />
                        ));

                        return isSuperset
                            ? <SupersetGroup key={groupIndex}>{cards}</SupersetGroup>
                            : cards;
                    })}
                </ExercisesContainer>
                <SaveButtonContainer>
                    <Divider/>
                    <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Guardando...' : 'Guardar cambios del día'}
                    </Button>
                </SaveButtonContainer>
            </Container>
        </form>
    );
};

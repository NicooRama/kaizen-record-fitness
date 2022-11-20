/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {DroppablePanel} from "@consus/react-ui-v2";
import {NewExerciseButton} from "./NewExerciseButton";
import {ExerciseGroup} from "../../routine.interface";
import {NormalExerciseGroupForm} from "./NormalExerciseGroupForm";
import {SuperSerieExerciseGroupForm} from "./SuperSerieExerciseGroupForm";
import {Exercise} from '../../../exercises/exercise.interface';

const ActionPanels = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({theme}: any) => theme.spacing.xs}px;
`

interface Props {
    form: any;
    dayIndex: number;
    removeExerciseGroup: (index: number) => void;
    onAddExerciseDrop: (event: any, id: string) => void;
    onAddSuperserieDrop: (event: any, id: string) => void;
    exercises: Exercise[];
}

export const ConventionalExercisesForm = ({
                                              form,
                                              dayIndex,
                                              removeExerciseGroup,
                                              onAddExerciseDrop,
                                              onAddSuperserieDrop,
                                              exercises,
                                          }: Props) => {
    return (<>
        <ActionPanels>
            <DroppablePanel
                onDrop={onAddExerciseDrop}>
                <NewExerciseButton
                    title={'Arrastra para agregar un ejercicio'}/>
            </DroppablePanel>
            <DroppablePanel
                onDrop={onAddSuperserieDrop}>
                <NewExerciseButton
                    title={'Arrastra para crear una super serie'}/>
            </DroppablePanel>
        </ActionPanels>
        {
            form.values.days[dayIndex].exerciseGroups.map((exerciseGroup: ExerciseGroup, exerciseGroupIndex: number) => (
                exerciseGroup.type === 'normal' ?
                    <NormalExerciseGroupForm
                        onRemove={() => removeExerciseGroup(exerciseGroupIndex)}
                        exerciseGroup={exerciseGroup}
                        dayIndex={dayIndex}
                        exerciseGroupIndex={exerciseGroupIndex}/> :
                    <SuperSerieExerciseGroupForm
                        exercises={exercises}
                        onRemove={() => removeExerciseGroup(exerciseGroupIndex)}
                        exerciseGroup={exerciseGroup}
                        dayIndex={dayIndex}
                        exerciseGroupIndex={exerciseGroupIndex}/>
            ))
        }
    </>)
};

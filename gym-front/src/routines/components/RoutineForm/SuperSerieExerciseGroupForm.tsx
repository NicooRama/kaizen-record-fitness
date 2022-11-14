/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {Card, Collapse, DroppablePanel, InteractiveRemoveButton, Text} from "@consus/react-ui-v2";
import {FormInput} from "@consus/react-forms-v2";
import {ExerciseGroup} from "../../routine.interface";
import {ExerciseSetsForm} from "./ExerciseSetsForm";
import {NewExerciseButton} from "./NewExerciseButton";
import {FieldArray} from "formik";
import {createRoutineExercise} from "../routine.utils";
import {Exercise} from "../../../exercises/exercise.interface";

const Content = styled.div`
  padding-top: ${({theme}: any) => theme.spacing.xs}px;
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

const ExerciseContainer = styled(Card)`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

const StyledCard = styled(Card)`
  background-color: ${({theme}: any) => theme.colors.primary.lightest};
`

interface Props {
    exercises: Exercise[];
    dayIndex: number,
    exerciseGroupIndex: number,
    exerciseGroup: ExerciseGroup,
    onRemove: () => void;
}

export const SuperSerieExerciseGroupForm = ({
                                                exercises,
                                                exerciseGroup,
                                                dayIndex,
                                                exerciseGroupIndex,
                                                onRemove,
                                            }: Props) => {
    const onAddExerciseDrop = (pushExercise: any) => {
        return (event: any, id: string) => {
            pushExercise(createRoutineExercise(exercises.find((exercise => exercise._id === id)) as Exercise));
        }
    }

    return (<StyledCard>
        <InteractiveRemoveButton onClick={onRemove} onCorner/>
        <Collapse title={"Super serie"} titleProps={{size: 'sm', weight: 'semiBold'} as any} initialOpen={true}>
            <Content>
                <FieldArray name={`days.${dayIndex}.exerciseGroups.${exerciseGroupIndex}.exercises`}>
                    {
                        ({push: pushExercise, remove: removeExercise}) => (
                            <>
                                <DroppablePanel
                                    onDrop={onAddExerciseDrop(pushExercise)}>
                                    <NewExerciseButton
                                        title={'Arrastra para agregar un ejercicio a la super serie'}/>
                                </DroppablePanel>
                                {
                                    exerciseGroup.exercises.map((exercise, exerciseIndex) => (
                                        <ExerciseContainer>
                                            <InteractiveRemoveButton onClick={() => removeExercise(exerciseIndex)} onCorner/>
                                            <Text size={'sm'}>{exerciseGroup.exercises[exerciseIndex].base.name}</Text>
                                            <ExerciseSetsForm dayIndex={dayIndex}
                                                              exerciseGroupIndex={exerciseGroupIndex}
                                                              exerciseIndex={exerciseIndex}/>
                                            <FormInput
                                                name={`days.${dayIndex}.exerciseGroups.${exerciseGroupIndex}.exercises.${exerciseIndex}.description`}
                                                placeholder={'Descripción'} fast/>
                                        </ExerciseContainer>
                                    ))
                                }
                            </>
                        )
                    }
                </FieldArray>
                <FormInput
                    name={`days.${dayIndex}.exerciseGroups.${exerciseGroupIndex}.rest`}
                    placeholder={'Descanso en segundos'} type={'tel'} fast/>
            </Content>
        </Collapse>
    </StyledCard>)
};

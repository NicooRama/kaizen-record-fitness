/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {
    Card,
    Collapse,
    DroppablePanel,
    fontAwesomeToIcon,
    Icon,
    InteractiveRemoveButton,
    Text
} from "@consus/react-ui-v2";
import {FormInput} from "@consus/react-forms-v2";
import {ExerciseGroup} from "../../routine.interface";
import {ExerciseSetsForm} from "./ExerciseSetsForm";
import {NewExerciseButton} from "./NewExerciseButton";
import {FieldArray} from "formik";
import {createRoutineExercise} from "../routine.utils";
import {Exercise} from "../../../exercises/exercise.interface";
import {faFireAlt} from "@fortawesome/free-solid-svg-icons";
import {ExerciseImage} from "../../../exercises/components/ExerciseImage";

const Content = styled.div`
  padding-top: ${({theme}: any) => theme.spacing.xs}px;
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

const ExerciseContainer = styled(Card)`
  display: grid;
  grid-template-columns: 250px 1fr;
  grid-gap: ${({theme}: any) => theme.spacing.xs}px;
  
  .exercise-card {
    .exercise-image {
      min-height: auto;
    }
  }
`

const ExerciseName = styled(Text)`
    grid-column: 1 / 3;
`

const ExerciseFormInputsContainer = styled.div`
  display: flex;
  grid-gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

const StyledCard = styled(Card)`
  background-color: hsl(32deg 100% 48% / 28%);
`

interface Props {
    exercises: Exercise[];
    dayIndex: number,
    exerciseGroupIndex: number,
    exerciseGroup: ExerciseGroup,
    onRemove: () => void;
}

const Title = styled.div`
  display: flex;
  flex-direction: row;
  gap: ${({theme}: any) => theme.spacing.xxs}px;
  align-items: center;
`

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
        <Collapse title={() => <Title>
            <Text size='sm' weight="semiBold">Super serie</Text>
            <Icon icon={fontAwesomeToIcon(faFireAlt)}/>
        </Title>} initialOpen={true}>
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
                                            <ExerciseName size={'sm'}>{exerciseGroup.exercises[exerciseIndex].base.name}</ExerciseName>
                                            <ExerciseImage image={exercise.base.images[0]} name={exercise.base.name} />
                                            <ExerciseFormInputsContainer>
                                                <InteractiveRemoveButton onClick={() => removeExercise(exerciseIndex)}
                                                                         onCorner/>
                                                <ExerciseSetsForm dayIndex={dayIndex}
                                                                  exerciseGroupIndex={exerciseGroupIndex}
                                                                  exerciseIndex={exerciseIndex}/>
                                                <FormInput
                                                    name={`days.${dayIndex}.exerciseGroups.${exerciseGroupIndex}.exercises.${exerciseIndex}.description`}
                                                    placeholder={'Descripción'} fast/>
                                            </ExerciseFormInputsContainer>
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

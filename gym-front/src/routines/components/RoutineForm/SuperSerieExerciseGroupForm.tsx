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
import {ExerciseMedia} from "../../../exercises/components/ExerciseMedia";
import {ExerciseContent} from "./containers/ExerciseContent";
import {ExerciseFormInputsContainer} from "./containers/ExerciseFormInputsContainer";
import {ExerciseGroupCard} from "./containers/ExerciseGroupCard";

const Content = styled.div`
  padding-top: ${({theme}: any) => theme.spacing.xs}px;
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

const ExercisesContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;

  div:nth-child(even) {
    div:first-of-type {
      direction: rtl;
      * {
        direction: ltr;
      }
    }
  }
`

const ExerciseContainer = styled(ExerciseGroupCard)`
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({theme}: any) => theme.spacing.xs}px;
`

const ExerciseName = styled(Text)`
  direction: ltr;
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
                                <ExercisesContainer>
                                    {
                                        exerciseGroup.exercises.map((exercise, exerciseIndex) => (
                                            <ExerciseContainer>
                                                <ExerciseName
                                                    size={'sm'}>{exerciseGroup.exercises[exerciseIndex].base.name}</ExerciseName>
                                                {/*<ExerciseImage image={exercise.base.images[0]} name={exercise.base.name} />*/}
                                                <ExerciseContent>
                                                    <ExerciseMedia exercise={exercise.base}/>
                                                    <ExerciseFormInputsContainer>
                                                        <InteractiveRemoveButton
                                                            onClick={() => removeExercise(exerciseIndex)}
                                                            onCorner/>
                                                        <ExerciseSetsForm dayIndex={dayIndex}
                                                                          exerciseGroupIndex={exerciseGroupIndex}
                                                                          exerciseIndex={exerciseIndex}/>
                                                        <FormInput
                                                            name={`days.${dayIndex}.exerciseGroups.${exerciseGroupIndex}.exercises.${exerciseIndex}.description`}
                                                            placeholder={'Descripción'} fast/>
                                                    </ExerciseFormInputsContainer>
                                                </ExerciseContent>
                                            </ExerciseContainer>
                                        ))
                                    }
                                </ExercisesContainer>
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

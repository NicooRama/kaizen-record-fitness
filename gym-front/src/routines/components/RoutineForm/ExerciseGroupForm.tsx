/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {Card, Collapse, DroppablePanel, Icon, InteractiveRemoveButton, Text} from "@consus/react-ui-v2";
import {FormInput} from "@consus/react-forms-v2";
import {ExerciseGroup, RoutineExercise} from "../../routine.interface";
import {ExerciseSetsForm} from "./ExerciseSetsForm";
import {NewExerciseButton} from "./NewExerciseButton";
import {FieldArray} from "formik";
import {ExerciseMedia} from "../../../exercises/components/ExerciseMedia";
import {ExerciseContent} from "./containers/ExerciseContent";
import {ExerciseFormInputsContainer} from "./containers/ExerciseFormInputsContainer";
import {ExerciseGroupCard} from "./containers/ExerciseGroupCard";
import {SortableTitle} from "./SortableTitle";
import {moveDown, moveUp} from "../../../shared/lib/@consus/react-forms-v2/form.utils";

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
      //direction: rtl;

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
  background-color: ${({color}: any) => color};
`

const Title = styled.div`
  display: flex;
  flex-direction: row;
  gap: ${({theme}: any) => theme.spacing.xxs}px;
  align-items: center;
`

interface Props {
    title: string;
    icon?: any;
    droppableText: string;
    color: string;
    dayIndex: number,
    exerciseGroupIndex: number,
    exerciseGroup: ExerciseGroup,
    onRemove: () => void;
    onCreateRoutineExercise: (id: string) => RoutineExercise;
    onSortUp: () => void;
    onSortDown: () => void;
}

export const ExerciseGroupForm = ({
                                      title,
                                      icon,
                                      droppableText,
                                      color,
                                      exerciseGroup,
                                      dayIndex,
                                      exerciseGroupIndex,
                                      onRemove,
                                      onCreateRoutineExercise,
                                      onSortUp,
                                      onSortDown,
                                  }: Props) => {
    const onAddExerciseDrop = (pushExercise: any) => {
        return (event: any, id: string) => {
            pushExercise(onCreateRoutineExercise(id));
        }
    }

    return (<StyledCard color={color}>
        <InteractiveRemoveButton onClick={onRemove} onCorner type={'button'}/>
        <Collapse title={
            () => <SortableTitle onSortUp={onSortUp}
                                 onSortDown={onSortDown}>
                <Title>
                    <Text size='sm' weight="semiBold">{title}</Text>
                    {icon && <Icon icon={icon}/> }
                </Title>
            </SortableTitle>
        } initialOpen={true}>
            <Content>
                <FieldArray name={`days.${dayIndex}.exerciseGroups.${exerciseGroupIndex}.exercises`}>
                    {
                        ({push: pushExercise, remove: removeExercise, move: moveExercise}) => (
                            <>
                                <DroppablePanel
                                    onDrop={onAddExerciseDrop(pushExercise)}>
                                    <NewExerciseButton
                                        title={droppableText}/>
                                </DroppablePanel>
                                <ExercisesContainer>
                                    {
                                        exerciseGroup.exercises.map((exercise, exerciseIndex) => (
                                            <ExerciseContainer>
                                                <SortableTitle
                                                    onSortUp={() => moveUp(moveExercise, exerciseIndex)}
                                                    onSortDown={() => moveDown(moveExercise, exerciseIndex, exerciseGroup.exercises.length)}
                                                >
                                                    <ExerciseName
                                                        size={'sm'}>{exerciseGroup.exercises[exerciseIndex].base.name}</ExerciseName>
                                                </SortableTitle>
                                                <ExerciseContent>
                                                    <ExerciseMedia exercise={exercise.base}/>
                                                    <ExerciseFormInputsContainer>
                                                        <InteractiveRemoveButton
                                                            onClick={() => removeExercise(exerciseIndex)}
                                                            onCorner
                                                            type={'button'}
                                                        />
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

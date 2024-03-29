
import styled from 'styled-components';
import {Collapse, InteractiveRemoveButton} from "@consus/react-ui";
import {FormInput} from "@consus/react-forms";
import {ExerciseGroup} from "../../routine.interface";
import {ExerciseSetsForm} from "./ExerciseSetsForm";
import {ExerciseFormInputsContainer} from "./containers/ExerciseFormInputsContainer";
import {ExerciseMedia} from "../../../exercises/components/ExerciseMedia";
import {ExerciseContent} from './containers/ExerciseContent';
import {ExerciseGroupCard} from './containers/ExerciseGroupCard';
import {SortableTitle} from './SortableTitle';

const Content = styled.div`
  padding-top: ${({theme}: any) => theme.spacing.xs}px;
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

interface Props {
    dayIndex: number,
    exerciseGroupIndex: number,
    exerciseGroup: ExerciseGroup,
    onRemove: () => void;
    onSortUp: () => void;
    onSortDown: () => void;
}

export const NormalExerciseGroupForm = ({
                                            exerciseGroup,
                                            dayIndex,
                                            exerciseGroupIndex,
                                            onRemove,
                                            onSortUp,
                                            onSortDown,
                                        }: Props) => {
    const exerciseIndex = 0;

    const baseExercise = exerciseGroup.exercises[exerciseIndex].base;

    return (<ExerciseGroupCard>
        <InteractiveRemoveButton onClick={onRemove} onCorner type={'button'}/>
        <Collapse title={
            () => <SortableTitle onSortUp={onSortUp}
                                 onSortDown={onSortDown}>{baseExercise.name}</SortableTitle>
        } initialOpen={true}>
            <Content>
                <ExerciseContent>
                    <ExerciseMedia exercise={baseExercise}/>
                    <ExerciseFormInputsContainer>
                        <ExerciseSetsForm dayIndex={dayIndex} exerciseGroupIndex={exerciseGroupIndex}
                                          exerciseIndex={exerciseIndex}/>
                        <FormInput
                            name={`days.${dayIndex}.exerciseGroups.${exerciseGroupIndex}.exercises.${exerciseIndex}.description`}
                            placeholder={'Descripción'} fast/>
                        <FormInput
                            name={`days.${dayIndex}.exerciseGroups.${exerciseGroupIndex}.rest`}
                            placeholder={'Descanso en segundos'} type={'tel'} fast/>
                    </ExerciseFormInputsContainer>
                </ExerciseContent>
            </Content>
        </Collapse>
    </ExerciseGroupCard>)
};

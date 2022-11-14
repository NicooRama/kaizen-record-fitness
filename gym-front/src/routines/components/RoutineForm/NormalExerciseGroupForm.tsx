/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {Card, Collapse, InteractiveRemoveButton, MinusButton, PlusButton, Text} from "@consus/react-ui-v2";
import {FieldArray} from "formik";
import {ExerciseSet} from "../../../../../gym-api/src/routine/routine.interface";
import {FormInput, FormRadioGroup, FormSelect} from "@consus/react-forms-v2";
import {ExerciseGroup} from "../../routine.interface";
import {createSet} from "../routine.utils";
import {ExerciseSetsForm} from "./ExerciseSetsForm";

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
}

export const NormalExerciseGroupForm = ({
                                            exerciseGroup,
                                            dayIndex,
                                            exerciseGroupIndex,
                                            onRemove,
                                        }: Props) => {
    const exerciseIndex = 0;

    return (<Card>
        <InteractiveRemoveButton onClick={onRemove} onCorner/>
        <Collapse title={exerciseGroup.exercises[exerciseIndex].base.name} titleProps={{size: 'sm'} as any} initialOpen={true}>
            <Content>
                <ExerciseSetsForm dayIndex={dayIndex} exerciseGroupIndex={exerciseGroupIndex} exerciseIndex={exerciseIndex} />
                <FormInput
                    name={`days.${dayIndex}.exerciseGroups.${exerciseGroupIndex}.exercises.${exerciseIndex}.description`}
                    placeholder={'Descripción'} fast/>
                <FormInput
                    name={`days.${dayIndex}.exerciseGroups.${exerciseGroupIndex}.rest`}
                    placeholder={'Descanso en segundos'} type={'tel'} fast/>
            </Content>
        </Collapse>
    </Card>)
};

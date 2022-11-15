/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {ExerciseSet} from "../../../../../gym-api/src/routine/routine.interface";
import {FormInput, FormSelect} from "@consus/react-forms-v2";
import {MinusButton, PlusButton} from "@consus/react-ui-v2";
import {createSet} from "../routine.utils";
import {FieldArray} from "formik";

const SetContainer = styled.div`
  display: grid;
  grid-template-columns: repeat( auto-fit, minmax(258px, 1fr));
  grid-gap: ${({theme}: any) => theme.spacing.xs}px;
`

const ButtonsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat( auto-fit, minmax(100px, 1fr));
  grid-gap: ${({theme}: any) => theme.spacing.xs}px;

  & > button {
    justify-content: center;
  }
`

const Set = styled.div`
  display: grid;
  grid-template-columns: minmax(100px, 1fr) minmax(150px, 1fr);
  grid-gap: ${({theme}: any) => theme.spacing.xs}px;
`

interface Props {
    dayIndex: number,
    exerciseGroupIndex: number,
    exerciseIndex: number,
}

const setTypeDisplayMap = new Map<string, string>([
    ['time', 'segundos'],
    ['quantity', 'repeticiones'],
    ['failure', 'al fallo'],
    ['min-max', 'como maximo'],
])

const setType = {
    //TODO: que es min max?
    options: ['time', 'quantity', 'min-max', 'failure'],
    render: (type: string) => {
        return setTypeDisplayMap.get(type)
    }
}

export const ExerciseSetsForm = ({
                                     dayIndex,
                                     exerciseGroupIndex,
                                     exerciseIndex,
                                 }: Props) => {
    return (<FieldArray
        name={`days.${dayIndex}.exerciseGroups.${exerciseGroupIndex}.exercises.${exerciseIndex}.sets`}>
        {
            ({
                 form,
                 push: pushSet,
                 pop: removeLastSet,
             }) => (
                <>
                    <SetContainer>
                    {
                        form.values.days[dayIndex].exerciseGroups[exerciseGroupIndex].exercises[exerciseIndex].sets.map(
                            (set: ExerciseSet, setIndex: number) => (
                                <Set>
                                    <FormInput
                                        name={`days.${dayIndex}.exerciseGroups.${exerciseGroupIndex}.exercises.${exerciseIndex}.sets.${setIndex}.quantity`}
                                        fast/>
                                    <FormSelect
                                        name={`days.${dayIndex}.exerciseGroups.${exerciseGroupIndex}.exercises.${exerciseIndex}.sets.${setIndex}.type`}
                                        options={setType.options}
                                        render={setType.render}
                                        fast/>
                                </Set>
                            )
                        )
                    }
                    </SetContainer>
                    <ButtonsContainer>
                        <PlusButton variant={'secondary'} onClick={() => pushSet(createSet())}/>
                        <MinusButton variant={'secondary'} onClick={removeLastSet}/>
                    </ButtonsContainer>
                </>
            )
        }
    </FieldArray>)
};

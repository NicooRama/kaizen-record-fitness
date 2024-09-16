import styled from 'styled-components';
import {FieldArray, getIn} from "formik";
import {PerformedSet, TrainingExercise} from "../../../../training.interface";
import {MinusButton, mobileMediaQuery, PlusButton} from "@consus/react-ui";
import {createPerformedSet} from "../../../../training.utils";
import {PerformedSetForm} from "./PerformedSetForm";

const PerformedSetsContainer = styled.div`
  display: grid;
  align-items: center;
  grid-gap: ${({theme}: any) => theme.spacing.xs}px;
  grid-template-columns: repeat(auto-fill, 270px);

    ${mobileMediaQuery} {
        grid-template-columns: 1fr;
    }  
`

const ControlButton = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
`

interface Props {
    name: string;
    previousExercise?: TrainingExercise | undefined;
}

export const PerformedSetsForm = ({name, previousExercise}: Props) => {


    return (<FieldArray name={name}>
        {
            ({
                 form: {values},
                 push: pushPerformedSet,
                 pop: removeLastPerformedSet,
             }) => {
                const performedSets = getIn(values, name);
                const lastPerformedSet = [...performedSets].pop();

                const addPerformedSet = () => pushPerformedSet(createPerformedSet(lastPerformedSet))

                const removePerformedSet = () => {
                    if (performedSets.length === 1) return;
                    removeLastPerformedSet();
                }

                return (
                    <>
                        <PerformedSetsContainer>
                            {
                                performedSets.map((performedSet: PerformedSet, performedSetIndex: number) => {
                                    const prevExercisePerformedSet = previousExercise?.performedSets[performedSetIndex];
                                    const valueName = `${name}.${performedSetIndex}.value`;
                                    const weightName = `${name}.${performedSetIndex}.weight`;

                                    return (
                                        <PerformedSetForm valueName={valueName}
                                                          weightName={weightName}
                                                          performedSet={performedSet}
                                                          prevExercisePerformedSet={prevExercisePerformedSet}
                                                          number={performedSetIndex + 1} />
                                    )
                                })
                            }
                        </PerformedSetsContainer>
                        <ControlButton>
                            <PlusButton type={'button'} color={'success.normal'} variant={'secondary'}
                                        onClick={addPerformedSet}/>
                            <MinusButton type={'button'} color={'error.normal'} variant={'secondary'}
                                         onClick={removePerformedSet}/>
                        </ControlButton>
                    </>
                )
            }
        }
    </FieldArray>)
};

/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {FieldArray, getIn} from "formik";
import {PerformedSet, TrainingExercise} from "../../../../training.interface";
import {IconButton, MinusButton, PlusButton, Text} from "@consus/react-ui-v2";
import {FormInput} from "@consus/react-forms-v2";
import {createPerformedSet} from "../../../../training.utils";
import {faRetweet} from "@fortawesome/free-solid-svg-icons";

const PerformedSetsContainer = styled.div`
  display: grid;
  align-items: center;
  grid-gap: ${({theme}: any) => theme.spacing.xs}px;
  grid-template-columns: repeat(auto-fill, 150px);
`

const PerformedSetContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${({theme}: any) => theme.spacing.xxs}px;
  padding: ${({theme}: any) => theme.spacing.xs}px;
  margin-top: ${({theme}: any) => theme.spacing.md}px;
  border: ${({theme}: any) => theme.border};
  position: relative;
`

const FormInputSetContainer = styled.div`
  position: relative;
`

const RepeatButton = styled(IconButton)`
  position: absolute;
  top: -${({theme}: any) => theme.spacing.md - 2}px;
  left: calc(50% - ${({theme}: any) => theme.spacing.sm}px);
  &.mini {
    padding: 2px;
  }
  &.circle {
    position: absolute;
  }
`

const FormInputSet = styled(FormInput)`
  width: 55px;

  input {
    text-align: center;
    padding: ${({theme}: any) => theme.spacing.xs}px;
  }
`

const SetNumber = styled(Text)`
  position: absolute;
  background-color: white;
  padding: 2px ${({theme}: any) => theme.spacing.xs}px;
  border: ${({theme}: any) => theme.border};
  border-radius: 25px;
  top: -${({theme}: any) => theme.spacing.md}px;
  left: calc(50% - ${({theme}: any) => theme.spacing.sm}px - 1px);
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
                 form: {values, setFieldValue},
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
                                        <PerformedSetContainer>
                                            <SetNumber size={'xs'}>{performedSetIndex + 1}</SetNumber>
                                            <FormInputSetContainer>
                                                <RepeatButton mini
                                                              icon={faRetweet}
                                                              onClick={() => {
                                                                  if(prevExercisePerformedSet?.value) {
                                                                      setFieldValue(valueName, prevExercisePerformedSet?.value)
                                                                  }
                                                              }}
                                                />
                                                <FormInputSet
                                                    name={valueName}
                                                    placeholder={prevExercisePerformedSet?.value}
                                                    fast/>
                                            </FormInputSetContainer>
                                            <Text size={'xs'}>de</Text>
                                            <FormInputSetContainer>
                                                <RepeatButton mini
                                                              icon={faRetweet}
                                                              onClick={() => {
                                                                  if(prevExercisePerformedSet?.weight) {
                                                                      setFieldValue(weightName, prevExercisePerformedSet?.weight)
                                                                  }
                                                              }}
                                                />
                                                <FormInputSet
                                                    name={weightName}
                                                    placeholder={prevExercisePerformedSet?.weight}
                                                    min={0}
                                                    type={'number'}
                                                    fast/>
                                            </FormInputSetContainer>
                                        </PerformedSetContainer>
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

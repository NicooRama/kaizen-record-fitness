/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {FieldArray, getIn} from "formik";
import {PerformedSet} from "../../training.interface";
import {MinusButton, PlusButton, Text} from "@consus/react-ui-v2";
import {FormInput} from "@consus/react-forms-v2";
import {createPerformedSet} from "../../training.utils";

const PerformedSetsContainer = styled.div`
  padding-top: ${({theme}: any) => theme.spacing.md}px;
  display: grid;
  align-items: center;
  grid-column-gap: ${({theme}: any) => theme.spacing.xs}px;
  grid-row-gap: ${({theme}: any) => theme.spacing.lg}px;
  grid-template-columns: repeat(auto-fill, 150px);
`

const PerformedSetContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${({theme}: any) => theme.spacing.xxs}px;
  padding: ${({theme}: any) => theme.spacing.xs}px;
  border: ${({theme}: any) => theme.border};
  position: relative;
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
    name: string
}

export const PerformedSetsForm = ({name}: Props) => {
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
                                performedSets.map((performedSet: PerformedSet, performedSetIndex: number) => (
                                    <PerformedSetContainer>
                                        <SetNumber size={'xs'}>{performedSetIndex + 1}</SetNumber>
                                        <FormInputSet
                                            name={`${name}.${performedSetIndex}.value`}
                                            fast/>
                                        <Text size={'xs'}>de</Text>
                                        <FormInputSet
                                            name={`${name}.${performedSetIndex}.weight`}
                                            min={0}
                                            type={'number'}
                                            fast/>
                                    </PerformedSetContainer>
                                ))
                            }
                            <ControlButton>
                                <PlusButton type={'button'} color={'success.normal'} variant={'secondary'} onClick={addPerformedSet}/>
                                <MinusButton type={'button'} color={'error.normal'} variant={'secondary'} onClick={removePerformedSet}/>
                            </ControlButton>
                        </PerformedSetsContainer>
                    </>
                )
            }
        }
    </FieldArray>)
};

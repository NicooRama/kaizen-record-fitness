/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {Image} from "../../exercise.interface";
import {
    PlusButton,
    fontAwesomeToIcon,
    Icon,
    InteractiveRemoveButton,
    Text,
    TrashButton,
    Card,
    Divider,
    VerticalDivider, mobileMediaQuery
} from "@consus/react-ui-v2";
import {FieldArray} from "formik";
import {FormInput} from '@consus/react-forms-v2';

import * as Yup from 'yup';

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({theme}: any) => theme.spacing.sm}px;
`

const StyledPlusButton = styled(PlusButton)`
  padding: 0;
  align-self: end;
`

interface Props {

}

export const instructionsValidationSchema = Yup.object().shape({})

const GroupInputs = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({theme}: any) => theme.spacing.xs}px;
  align-self: start;
`

const GroupContainer = styled(Card)`
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({theme}: any) => theme.spacing.xs}px;
  height: fill-available;
  grid-template-rows: auto 1fr auto;
`

const InputControl = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  grid-gap: ${({theme}: any) => theme.spacing.xs}px;
`

export const HowToContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-gap: ${({theme}: any) => theme.spacing.xs}px;
  
  ${mobileMediaQuery} {
    grid-template-columns: 1fr;
  }
`;

export const ExerciseInstructionsForm = ({}: Props) => {
    return (<Container>
        { /** generalizar **/ }
        <FieldArray name={'steps'}>
            {
                ({form, push, remove}) => (
                    <GroupContainer>
                        <Text size={'sm'}>Pasos</Text>
                        <GroupInputs>
                            {
                                form.values.steps.map((step: string, i: number) => (
                                    <InputControl key={`step${i}`}>
                                        <FormInput name={`steps.${i}`} placeholder={`Paso ${i + 1}`} fast/>
                                        <TrashButton onClick={() => remove(i)} circle={false} />
                                    </InputControl>
                                ))
                            }
                        </GroupInputs>
                        <StyledPlusButton onClick={() => push('')} variant={'tertiary'}>Agregar
                            paso</StyledPlusButton>
                    </GroupContainer>
                )
            }
        </FieldArray>
        <FieldArray name={'observations'}>
            {
                ({form, push, remove}) => (
                    <GroupContainer>
                        <Text size={'sm'}>Observaciones</Text>
                        <GroupInputs>
                            {
                                form.values.observations.map((observation: string, i: number) => (
                                    <InputControl key={`observation${i}`}>
                                        <FormInput name={`observations.${i}`} placeholder={`Observación ${i + 1}`} fast/>
                                        <TrashButton onClick={() => remove(i)} circle={false} />
                                    </InputControl>
                                ))
                            }
                        </GroupInputs>
                        <StyledPlusButton onClick={() => push('')} variant={'tertiary'}>Agregar
                            observación</StyledPlusButton>
                    </GroupContainer>
                )
            }
        </FieldArray>
        <HowToContainer>
            <FieldArray name={'howTo.shouldDo'}>
                {
                    ({form, push, remove}) => (
                        <GroupContainer>
                            <Text size={'sm'}>Como hacer el ejercicio</Text>
                            <GroupInputs>
                                {
                                    form.values.howTo.shouldDo.map((shouldDo: string, i: number) => (
                                        <InputControl key={`howToShouldDo${i}`}>
                                            <FormInput name={`howTo.shouldDo.${i}`} placeholder={`Instrucción ${i + 1}`} fast/>
                                            <TrashButton onClick={() => remove(i)} circle={false} />
                                        </InputControl>
                                    ))
                                }
                            </GroupInputs>
                            <StyledPlusButton onClick={() => push('')} variant={'tertiary'}>Agregar
                                instrucción</StyledPlusButton>
                        </GroupContainer>
                    )
                }
            </FieldArray>
            <FieldArray name={'howTo.shouldNotDo'}>
                {
                    ({form, push, remove}) => (
                        <GroupContainer>
                            <Text size={'sm'}>Errores comunes</Text>
                            <GroupInputs>
                                {
                                    form.values.howTo.shouldNotDo.map((shouldNotDo: string, i: number) => (
                                        <InputControl key={`howToShouldNotDo${i}`}>
                                            <FormInput name={`howTo.shouldNotDo.${i}`} placeholder={`Error ${i + 1}`} fast/>
                                            <TrashButton onClick={() => remove(i)} circle={false} />
                                        </InputControl>
                                    ))
                                }
                            </GroupInputs>
                            <StyledPlusButton onClick={() => push('')} variant={'tertiary'}>Agregar
                                error</StyledPlusButton>
                        </GroupContainer>
                    )
                }
            </FieldArray>
        </HowToContainer>
    </Container>)
};

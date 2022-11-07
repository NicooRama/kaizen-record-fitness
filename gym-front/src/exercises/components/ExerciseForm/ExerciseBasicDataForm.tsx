/** @jsxImportSource @emotion/react */
import {FormCheckOptionSelector, FormInput, FormRadioGroup, FormRichInput } from '@consus/react-forms-v2';
import styled from '@emotion/styled';
import * as Yup from 'yup';
import { Static } from '../../../statics/static.interfaces';

interface Props {
    muscles: Static[];
    groups: Static[];
    secondaryMuscles: Static[];
}

export const basicDataValidationSchema = Yup.object().shape({
    name: Yup.string().required('Ingrese un nombre'),
    group: Yup.object().nullable().required('Seleccione un grupo'),
    mainMuscle: Yup.object().nullable().required('Seleccione el músculo principal'),
    secondaryMuscles: Yup.array().of(Yup.object())
})

export const ExerciseBasicDataForm = ({
    muscles,
    groups,
    secondaryMuscles,
                                      }: Props) => {
    return (<>
        <FormInput name={'name'} label={'Nombre'} />
        <FormRadioGroup label={'Grupo'} name={'group'} options={groups} render={'name'} />
        <FormRadioGroup label={'Músculo principal'} name={'mainMuscle'} options={muscles} render={'name'} />
        <FormCheckOptionSelector label={'Músculos secundarios'} name={'secondaryMuscles'} options={secondaryMuscles} render={'name'} />
        <FormRichInput name={'description'} label={'Descripción'} />
    </>)
};

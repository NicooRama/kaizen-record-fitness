/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import * as Yup from 'yup';
import {FormInput, FormRadioGroup, FormRichInput} from "@consus/react-forms-v2";

const Container = styled.div`

`

interface Props {
}

export const basicDataValidationSchema = Yup.object().shape({
    name: Yup.string().max(250).required('Ingrese un nombre'),
    goal: Yup.string().max(250),
    type: Yup.string().required('Seleccione un tipo'),
    description: Yup.string().max(5000),
})

const routineType = {
    options: ['daily', 'cyclical'],
    render: (type: string) => {
        return type === 'daily' ? 'Diaria' : 'Cíclica';
    }
}

export const RoutineBasicDataForm = ({}: Props) => {
    return (<>
        <FormInput name={'name'} label={'Nombre'} />
        <FormInput name={'goal'} label={'Objetivo'} />
        <FormRadioGroup label={'Tipo'} name={'type'} options={routineType.options} render={routineType.render} />
        <FormRichInput name={'description'} label={'Descripción'} />
    </>)
};

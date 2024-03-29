import {Button, LoaderWrapper, Text} from "@consus/react-ui"
import {Form, Formik} from "formik"
import * as Yup from 'yup';
import {FormInput, FormTextArea} from "@consus/react-forms";
import styled from 'styled-components';
import React from "react";


const Container = styled.div`
    display: grid;
    grid-template-columns: 1fr;
    grid-gap: ${({theme}: any) => theme.spacing.md}px;
`

const RequiredInputsContainer = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-gap: ${({theme}: any) => theme.spacing.md}px;
  
   & > * {
     min-width: 0;
   }
`

interface StaticTypeFormProps {
    onSubmit: (values: any) => Promise<void>;
    saving: boolean;
}

const validationSchema = () => Yup.object().shape({
    name: Yup.string().required('Ingrese un nombre'),
    accessor: Yup.string().required('Ingrese un acceso'),
    description: Yup.string(),
});
const initialValues = () => ({
    name: '',
    accessor: '',
    description: '',
});

export const StaticTypeForm = ({
                                   onSubmit,
                                   saving
                               }: StaticTypeFormProps) => {
    const handleSubmit = async (values: any, {setSubmitting, resetForm}: any) => {
        setSubmitting(true);
        try {
            await onSubmit(values);
            resetForm();
        } catch (e) {
            console.error(e);
        } finally {
            setSubmitting(false);
        }
    }

    return <Formik
        initialValues={initialValues()}
        validationSchema={validationSchema()}
        enableReinitialize={true}
        onSubmit={handleSubmit}
    >
        {({
              handleSubmit,
              isSubmitting,
          }) => (
            //@ts-ignore
            <Form>
                <Container>
                    <Text weight={'semiBold'}>Nuevo Tipo de Estático</Text>
                    <RequiredInputsContainer>
                        <FormInput label={'Nombre*'} name={'name'}/>
                        <FormInput label={'Acceso*'} name={'accessor'}/>
                    </RequiredInputsContainer>
                    <FormTextArea label={'Descripción'} name={'description'}/>
                    <LoaderWrapper loading={isSubmitting || saving} center={true}>
                        <Button type={'submit'} onClick={handleSubmit}>Guardar</Button>
                    </LoaderWrapper>
                </Container>
            </Form>
        )}
    </Formik>
}

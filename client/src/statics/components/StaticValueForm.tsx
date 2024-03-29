import {LoaderWrapper, PlusButton} from "@consus/react-ui"
import {Form, Formik} from "formik"
import * as Yup from 'yup';
import {FormInput} from "@consus/react-forms";
import styled from 'styled-components';
import React from "react";


const Container = styled.div`
    display: grid;
    grid-template-columns: 1fr auto;
    grid-gap: ${({theme}: any) => theme.spacing.md}px;
`

interface StaticValueFormProps {
    onSubmit: (values: any) => Promise<void>;
}

const validationSchema = () => Yup.object().shape({
    name: Yup.string().required('Ingrese un nombre')
});
const initialValues = () => ({
    name: ''
});

export const StaticValueForm = ({
                                    onSubmit,
                                }: StaticValueFormProps) => {
    const handleSubmit = async (values: any, {setSubmitting}: any) => {
        setSubmitting(true);
        try {
            await onSubmit(values);
        } catch (e) {
            setSubmitting(false);
            console.error(e);
        }
        setSubmitting(false);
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
                    <FormInput name={'name'} autoFocus />
                    <LoaderWrapper loading={isSubmitting} center={true}>
                        <PlusButton type={'submit'} variant={'secondary'} onClick={handleSubmit}>Agregar</PlusButton>
                    </LoaderWrapper>
                </Container>
            </Form>
        )}
    </Formik>
}

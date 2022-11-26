import {Button, LoaderWrapper, Text} from "@consus/react-ui-v2"
import {Form, Formik} from "formik"
import * as Yup from 'yup';
import PropTypes from 'prop-types';
import {FormInput, StandardValidations} from "@consus/react-forms-v2";
import styled from '@emotion/styled';
import {Training} from "../../training.interface";
import {RoutineSwimlane} from "../../../routines/components/RoutineSwimlane";

/** @jsxImportSource @emotion/react */
const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({theme}: any) => theme.spacing.md}px;
`

interface TrainingFormProps {
    editMode?: boolean,
    training?: Training,
    onSubmit: (values: any) => Promise<void>;
}

const validationSchema = () => Yup.object().shape({});
const initialValues = () => ({
    name: '',
    startDate: null,
    endDate: null,
    routine: null,
    days: []
});

export const TrainingForm = ({
                                editMode,
                                training,
                                onSubmit,
                            }: TrainingFormProps) => {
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
            <Form>
                <Container>
                    <RoutineSwimlane />
                    <LoaderWrapper loading={isSubmitting} center={true}>
                        <Button type={'submit'} onClick={handleSubmit}>Guardar</Button>
                    </LoaderWrapper>
                </Container>
            </Form>
        )}
    </Formik>
}

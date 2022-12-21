import {LoaderWrapper, PlusButton, SkeletonLoader} from "@consus/react-ui-v2"
import {Form, Formik} from "formik"
import * as Yup from 'yup';
import {FormControlWrapper, FormInput} from "@consus/react-forms-v2";
import styled from '@emotion/styled';
import {RoutineSwimlane} from "../../../routines/components/RoutineSwimlane/RoutineSwimlane";
import {Routine} from "../../../routines/routine.interface";
import {useRoutines} from "../../../routines/routine.hooks";
import {RoutineSwimlaneSkeleton} from "../../../routines/components/RoutineSwimlane/RoutineSwimlaneSkeleton";

/** @jsxImportSource @emotion/react */
const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({theme}: any) => theme.spacing.md}px;
`

const StyledLoaderWrapper = styled(LoaderWrapper as any)`
  button, .loader {
    margin-left: auto;
  }
`

interface TrainingFormProps {
    onSubmit: (values: any) => Promise<void>;
}

const validationSchema = () => Yup.object().shape({
    name: Yup.string().max(250).required('Debe ingresar un nombre'),
    routine: Yup.object().nullable().required('Debe seleccionar una rutina')
});
const initialValues = () => ({
    name: '',
    routine: null,
    days: []
});

export const TrainingForm = ({
                                 onSubmit,
                             }: TrainingFormProps) => {
    const [routines, loadingRoutines] = useRoutines();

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
        enableReinitialize={false}
        onSubmit={handleSubmit}
    >
        {({
              handleSubmit,
              isSubmitting,
              setFieldValue,
              values,
          }) => (
            <Form>
                <Container>
                    <FormInput label={'Nombre'} name={'name'}/>
                    <FormControlWrapper label={'Rutina del entrenamiento'} name={'routine'}>
                        {
                            () => <SkeletonLoader loading={loadingRoutines} skeleton={<RoutineSwimlaneSkeleton />}>
                                <RoutineSwimlane routines={routines}
                                                 selectedRoutine={values.routine}
                                                 onClick={(routine: Routine) => setFieldValue('routine', routine)}/>
                            </SkeletonLoader>
                        }
                    </FormControlWrapper>
                    <StyledLoaderWrapper loading={isSubmitting} center={false}>
                        <PlusButton type={'submit'} onClick={handleSubmit}>Crear</PlusButton>
                    </StyledLoaderWrapper>
                </Container>
            </Form>
        )}
    </Formik>
}


// <RoutineSelector>
//     <Text size={'sm'}>Rutina del entrenamiento</Text>
//     <RoutineSwimlane selectedRoutine={values.routine}
//                      onClick={(routine: Routine) => setFieldValue('routine', routine)}/>
// </RoutineSelector>

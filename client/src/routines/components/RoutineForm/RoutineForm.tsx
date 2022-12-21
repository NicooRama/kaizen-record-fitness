/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {Stepper} from '../../../shared/lib/@consus/react-ui-v2/Stepper/Stepper';
import {Form, Formik} from 'formik';
import {basicDataValidationSchema, RoutineBasicDataForm} from "./RoutineBasicDataForm";
import {NavigationPanel} from "../../../shared/lib/@consus/react-ui-v2/NavigationPanel/NavigationPanel";
import {useSaveRoutine, useUpdateRoutine} from "../../routine.hooks";
import {Routine} from '../../routine.interface';
import {useSteps} from '../../../shared/lib/@consus/react-forms-v2/useSteps';
import {daysValidationSchema, RoutineDaysForm} from "./RoutineDaysForm";
import {useInfiniteExercises} from "../../../exercises/exercise.hooks";
import {useStatics} from "../../../statics/static.hooks";
import { RoutineFormSkeleton } from './RoutineFormSkeleton';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({theme}: any) => theme.spacing.md}px;
`

interface Props {
    routine?: Routine;
    editMode?: boolean;
    loading: boolean;
}

const initialValues = (routine?: Routine) => {
    if (!routine) {
        return {
            name: '',
            goal: '',
            description: '',
            type: '',
            days: [],
        }
    }

    return {...routine};
}

export const RoutineForm = ({
                                routine,
                                editMode,
                                loading
                            }: Props) => {

    const [saveRoutine] = useSaveRoutine();
    const [updateRoutine] = useUpdateRoutine();
    const [exercises] = useInfiniteExercises();

    const {
        modalities,
        groups,
        actions,
        equipments,
        muscles,
        secondaryMuscles,
    } = useStatics();

    const stepInitialStatus = editMode ? 'completed' : 'uncompleted';

    const {
        steps,
        activeStep,
        goNext,
        goBack,
        isFirstStep,
        isLastStep,
        stepsCount,
        setActiveStep
    } = useSteps([
        {
            title: 'Datos básicos',
            status: stepInitialStatus,
        },
        {
            title: 'Días',
            status: stepInitialStatus,
        },
    ], 1)


    const getStepInfo = (activeStep: number) => {
        switch (activeStep) {
            case 1:
                return {
                    step: <RoutineBasicDataForm/>,
                    validationSchema: basicDataValidationSchema
                };
            case 2:
                return {
                    step: <RoutineDaysForm exercises={exercises}
                                           groups={groups}
                                           actions={actions}
                                           equipments={equipments}
                                           modalities={modalities}
                                           muscles={muscles}
                                           secondaryMuscles={secondaryMuscles}
                    />,
                    validationSchema: daysValidationSchema,
                }
            default:
                return {
                    step: <div></div>,
                    validationSchema: {},
                }
        }
    }

    const {step, validationSchema} = getStepInfo(activeStep);


    const handleSubmit = async (values: any, {setTouched, setSubmitting}: any) => {
        if (isLastStep) {
            if (editMode) {
                if (values.userId) {
                    await updateRoutine(values);
                } else {
                    await saveRoutine({
                        ...values,
                        _id: undefined
                    });
                }
            } else { //create mode
                await saveRoutine(values);
            }

        } else {
            goNext();
            setTouched({});
            setSubmitting(false);
        }
    }

    return (<Container>
        <Formik initialValues={initialValues(routine)}
                onSubmit={handleSubmit}
                validationSchema={validationSchema}
                validateOnChange={false}
                enableReinitialize={true}
        >
            {({isSubmitting}) => (
                <Container>
                    <Stepper steps={steps} activeStep={activeStep} onClick={setActiveStep}/>
                    {
                        loading ? <RoutineFormSkeleton /> : <Form>
                            <Container>
                                {step}
                                <NavigationPanel showPrev={isFirstStep}
                                                 actualStep={activeStep}
                                                 totalSteps={stepsCount}
                                                 isSubmitting={isSubmitting}
                                                 onBack={goBack}
                                                 nextText={isLastStep ? 'Guardar' : 'Siguiente'}
                                />
                            </Container>
                        </Form>
                    }
                </Container>
            )}
        </Formik>
    </Container>)
};

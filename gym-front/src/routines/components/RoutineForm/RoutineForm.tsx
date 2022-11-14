/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {Stepper} from '../../../shared/lib/@consus/react-ui-v2/Stepper/Stepper';
import {Form, Formik} from 'formik';
import {basicDataValidationSchema, RoutineBasicDataForm} from "./RoutineBasicDataForm";
import {NavigationPanel} from "../../../shared/lib/@consus/react-ui-v2/NavigationPanel";
import {useSaveRoutine, useUpdateRoutine} from "../../routine.hooks";
import {Routine} from '../../routine.interface';
import {useSteps} from '../../../shared/lib/@consus/react-forms-v2/useSteps';
import {daysValidationSchema, RoutineDaysForm} from "./RoutineDaysForm";
import {useExercises, useInfiniteExercises} from "../../../exercises/exercise.hooks";
import {useStatics} from "../../../statics/static.hooks";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({theme}: any) => theme.spacing.md}px;
`

interface Props {
    routine?: Routine;
    editMode?: boolean;
}

const initialValues = ({}: any, routine?: Routine) => {
    if (!routine) {
        return {
            name: '',
            goal: '',
            description: '',
            daily: '',
            days: [],
        }
    }
    const formRoutine = {
        ...routine,
    }

    return formRoutine;
}

export const RoutineForm = ({
                                routine,
                                editMode,
                            }: Props) => {

    const [saveRoutine, saving] = useSaveRoutine();
    const [updateRoutine, updating] = useUpdateRoutine();
    const [exercises, fetching,
        fetchNextPage] = useInfiniteExercises();

    const {
        modalities,
        groups,
        actions,
        equipments,
        muscles,
        secondaryMuscles,
        loadingStatics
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
    ], 2)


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
        console.log(values);
        if (isLastStep) {
            if (!editMode) {
                await saveRoutine(values);
            } else {
                await updateRoutine(values);
            }

        } else {
            goNext();
            setTouched({});
            setSubmitting(false);
        }
    }

    return (<Container>
        <Formik initialValues={initialValues({}, routine)}
                onSubmit={handleSubmit}
                validationSchema={validationSchema}
                enableReinitialize={true}
        >
            {({isSubmitting, errors}) => (
                <Container>
                    <Stepper steps={steps} activeStep={activeStep} onClick={setActiveStep}/>
                    <Form>
                        <Container>
                            {step}
                            {
                                JSON.stringify(errors)
                            }
                            <NavigationPanel showPrev={isFirstStep}
                                             actualStep={activeStep}
                                             totalSteps={stepsCount}
                                             isSubmitting={isSubmitting}
                                             onBack={goBack}
                                             nextText={isLastStep ? 'Guardar' : 'Siguiente'}
                            />
                        </Container>
                    </Form>
                </Container>
            )}
        </Formik>
    </Container>)
};

/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {Stepper} from '../../../shared/lib/@consus/react-ui-v2/Stepper/Stepper';
import {Form, Formik} from 'formik';
import {basicDataValidationSchema, ExerciseBasicDataForm} from "./ExerciseBasicDataForm";
import {useStatics} from "../../../statics/static.hooks";
import {NavigationPanel} from "../../../shared/lib/@consus/react-ui-v2/NavigationPanel/NavigationPanel";
import {ExerciseMediasForm, mediaValidationSchema} from "./ExerciseMediasForm";
import {
    additionalInformationValidationSchema,
    ExerciseAdditionalInformationForm
} from "./ExerciseAdditionalInformationForm";
import {ExerciseInstructionsForm, instructionsValidationSchema} from "./ExerciseInstructionsForm";
import {useSaveExercise, useUpdateExercise} from "../../exercise.hooks";
import {Exercise} from '../../exercise.interface';
import {byId} from '@consus/js-utils';
import {bySomeId} from '../../../shared/lib/@consus/js-utils/FuncUtils';
import {useSteps} from '../../../shared/lib/@consus/react-forms-v2/useSteps';
import {ExerciseFormSkeleton} from "./ExerciseFormSkeleton";

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({theme}: any) => theme.spacing.md}px;
`

interface Props {
    exercise?: Exercise;
    editMode?: boolean;
    loading: boolean;
}

const initialValues = ({
                           modalities,
                           plans,
                           groups,
                           actions,
                           equipments,
                           muscles,
                           secondaryMuscles,
                       }: any, exercise?: Exercise) => {
    if (!exercise) {
        return {
            name: '',
            description: '',
            group: null,
            mainMuscle: null,
            secondaryMuscles: [],
            images: [],
            videos: [],
            observations: [],
            plans: [],
            action: null,
            requiredEquipments: [],
            modalities: [],
            tags: [],
            howTo: {
                shouldDo: [],
                shouldNotDo: [],
            },
            steps: [],
        }
    }

    const formExercise = {
        ...exercise,
        mainMuscle: muscles.find(byId(exercise.mainMuscle)),
        group: groups.find(byId(exercise.group)),
        secondaryMuscles: secondaryMuscles.filter(bySomeId(exercise.secondaryMuscles)),
        action: exercise.action ? actions.find(byId(exercise.action)) : null,
        plans: plans.filter(bySomeId(exercise.plans)),
        requiredEquipments: equipments.filter(bySomeId(exercise.requiredEquipments)),
        modalities: modalities.filter(bySomeId(exercise.modalities)),
        howTo: exercise.howTo || {shouldDo: [],shouldNotDo: []}
    }

    return formExercise;
}

export const ExerciseForm = ({
                                 exercise,
                                 editMode,
                                 loading,
                             }: Props) => {
    const {
        modalities,
        plans,
        groups,
        actions,
        equipments,
        muscles,
        secondaryMuscles,
    } = useStatics();

    const [saveExercise] = useSaveExercise();
    const [updateExercise] = useUpdateExercise();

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
            title: 'Imágenes y videos',
            status: stepInitialStatus,
        },
        {
            title: 'Información adicional',
            status: stepInitialStatus,
        },
        {
            title: 'Instrucciones',
            status: stepInitialStatus,
        },
    ])


    const getStepInfo = (activeStep: number) => {
        switch (activeStep) {
            case 1:
                return {
                    step: <ExerciseBasicDataForm muscles={muscles} groups={groups}
                                                 secondaryMuscles={secondaryMuscles}/>,
                    validationSchema: basicDataValidationSchema
                };
            case 2:
                return {
                    step: <ExerciseMediasForm/>,
                    validationSchema: mediaValidationSchema
                }
            case 3:
                return {
                    step: <ExerciseAdditionalInformationForm plans={plans} actions={actions} equipments={equipments}
                                                             modalities={modalities}/>,
                    validationSchema: additionalInformationValidationSchema,
                }
            case 4:
                return {
                    step: <ExerciseInstructionsForm/>,
                    validationSchema: instructionsValidationSchema,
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
                    await updateExercise(values);
                } else {
                    const baseId = values._id
                    await saveExercise({
                        ...values,
                        baseId,
                        _id: undefined
                    });
                }
            } else { //create mode
                await saveExercise(values);
            }
        } else {
            goNext();
            setTouched({});
            setSubmitting(false);
        }
    }



    return (<Container>
        <Formik initialValues={initialValues({
            modalities,
            plans,
            groups,
            actions,
            equipments,
            muscles,
            secondaryMuscles,
        }, exercise)}
                onSubmit={handleSubmit}
                validationSchema={validationSchema}
                enableReinitialize={true}
        >
            {({isSubmitting}) => (
                <Container>
                    <Stepper steps={steps} activeStep={activeStep} onClick={setActiveStep}/>
                    {
                        loading ? <ExerciseFormSkeleton /> : <Form>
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

/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {Stepper} from '../../../shared/lib/@consus/react-ui-v2/Stepper/Stepper';
import {useState} from "react";
import {Form, Formik} from 'formik';
import {basicDataValidationSchema, ExerciseBasicDataForm} from "./ExerciseBasicDataForm";
import {Button} from '@consus/react-ui-v2';
import {useStatics} from "../../../statics/static.hooks";
import {NavigationPanel} from "../../../shared/lib/@consus/react-ui-v2/NavigationPanel";
import {ExerciseMediasForm, mediaValidationSchema} from "./ExerciseMediasForm";
import {
    additionalInformationValidationSchema,
    ExerciseAdditionalInformationForm
} from "./ExerciseAdditionalInformationForm";
import {ExerciseInstructionsForm, instructionsValidationSchema} from "./ExerciseInstructionsForm";
import {useSaveExercise, useUpdateExercise} from "../../exercise.hooks";
import {Exercise} from '../../exercise.interface';
import {Static} from "../../../statics/static.interfaces";
import { byId } from '@consus/js-utils';
import { bySomeId } from '../../../shared/lib/@consus/js-utils/FuncUtils';

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({theme}: any) => theme.spacing.md}px;
`

interface Props {
    exercise?: Exercise;
    editMode?: boolean;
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
        action: actions.find(byId(exercise.action)),
        plans: plans.filter(bySomeId(exercise.plans)),
        requiredEquipments: equipments.filter(bySomeId(exercise.requiredEquipments)),
        modalities: modalities.filter(bySomeId(exercise.modalities)),
    }

    return formExercise;
}

export const ExerciseForm = ({
                                 exercise,
                                 editMode,
                             }: Props) => {
    const [activeStep, setActiveStep] = useState(1);

    const {
        modalities,
        plans,
        groups,
        actions,
        equipments,
        muscles,
        secondaryMuscles,
        loadingStatics
    } = useStatics();

    const [saveExercise, saving] = useSaveExercise();
    const [updateExercise, updating] = useUpdateExercise();

    //TODO: mejorar
    const steps: {title: string, status: 'completed' | 'uncompleted' | 'actual'}[] = [
        {
            title: 'Datos básicos',
            status: editMode ? 'completed' : 'uncompleted',
        },
        {
            title: 'Imágenes y videos',
            status: editMode ? 'completed' : 'uncompleted',
        },
        {
            title: 'Información adicional',
            status: editMode ? 'completed' : 'uncompleted',
        },
        {
            title: 'Instrucciones',
            status: editMode ? 'completed' : 'uncompleted',
        },
    ];

    const goNext = () => {
        setActiveStep(activeStep + 1);
    }

    const goBack = () => {
        setActiveStep(activeStep - 1);
    }

    const isFirstStep = activeStep > 1;
    const isLastStep = activeStep === steps.length;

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
            if(!editMode) {
                await saveExercise(values);
            } else {
                await updateExercise(values);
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
                    <Form>
                        <Container>
                            {step}
                            <NavigationPanel showPrev={isFirstStep}
                                             actualStep={activeStep}
                                             totalSteps={steps.length}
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

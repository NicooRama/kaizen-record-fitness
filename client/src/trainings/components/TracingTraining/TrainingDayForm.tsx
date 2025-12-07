import {Button, Divider, LoaderWrapper} from "@consus/react-ui"
import {Form, Formik} from "formik"
import * as Yup from 'yup';
import styled from 'styled-components';
import {TrainingDay} from "../../training.interface";
import {ExerciseGroupType} from "../../../routines/routine.utils";
import {TrainingNormalExerciseGroupForm} from "./ExerciseGroupForm/TrainingNormalExerciseGroupForm";
import {clone} from "../../../shared/lib/@consus/js-utils/ObjectUtils";
import {TrainingSuperSetExerciseGroupForm} from "./ExerciseGroupForm/TrainingSuperSetExerciseGroupForm";


const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({theme}: any) => theme.spacing.md}px;
`

const ExerciseGroupsContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

const SaveButtonContainer = styled.div`
    position: sticky;
    bottom: 0;
    padding-bottom: ${({theme}: any) => theme.spacing.md}px;
    margin-bottom: -${({theme}: any) => theme.spacing.md}px;
    background-color: white;

    display: flex;
    flex-direction: column;
    gap: ${({theme}: any) => theme.spacing.md}px;

    z-index: 1;
    
    button {
        margin-left: auto;
    }
`

interface TrainingDayFormProps {
    day: TrainingDay;
    previousDays: TrainingDay[];
    onSubmit: (values: any) => Promise<void>;
}

const validationSchema = () => Yup.object().shape({});

export const TrainingDayForm = ({
                                    day,
                                    previousDays,
                                    onSubmit,
                                }: TrainingDayFormProps) => {
    const handleSubmit = async (values: any, {setSubmitting}: any) => {
        const valuesToSubmit = clone(values);
        valuesToSubmit.exerciseGroups.forEach((exerciseGroup: any) => {
            exerciseGroup.exercises.forEach((exercise: any) => {
                exercise.updatedAt = new Date();
                exercise.performedSets.forEach((set: any) => {
                    set.updatedAt = new Date();
                })
            })
        })

        setSubmitting(true);
        try {
            await onSubmit(valuesToSubmit);
        } catch (e) {
            setSubmitting(false);
            console.error(e);
        }
        setSubmitting(false);
    }

    const showDivider = (exerciseGroupIndex: number) => {
        const exerciseGroups = day.exerciseGroups;
        const nextGroup = exerciseGroups[exerciseGroupIndex + 1];
        if (exerciseGroups[exerciseGroupIndex].type === ExerciseGroupType.SUPER_SET) return false;
        if (exerciseGroups.length - 1 === exerciseGroupIndex) return false;
        if (nextGroup && nextGroup.type === ExerciseGroupType.SUPER_SET) return false;

        return true;
    }

    return <Formik
        initialValues={clone(day)}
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
                    <ExerciseGroupsContainer>
                        {
                            day.exerciseGroups.map((exerciseGroup, exerciseGroupIndex) => (
                                <>
                                    {
                                        exerciseGroup.type === 'normal' ? <TrainingNormalExerciseGroupForm
                                            name={`exerciseGroups.${exerciseGroupIndex}`}
                                            exerciseGroup={exerciseGroup}
                                            previousDays={previousDays}
                                        /> : <TrainingSuperSetExerciseGroupForm
                                            name={`exerciseGroups.${exerciseGroupIndex}`}
                                            exerciseGroup={exerciseGroup}
                                            previousDays={previousDays}
                                        />
                                    }
                                    {showDivider(exerciseGroupIndex) && <Divider/>}
                                </>
                            ))
                        }
                    </ExerciseGroupsContainer>
                    <SaveButtonContainer>
                        <Divider />
                        <Button type={'submit'} onClick={handleSubmit} disabled={isSubmitting}>{isSubmitting ? "Guardando..." : "Guardar cambios del día"}</Button>
                    </SaveButtonContainer>
                </Container>
            </Form>
        )}
    </Formik>
}

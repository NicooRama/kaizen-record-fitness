import {Button, Divider, LoaderWrapper} from "@consus/react-ui-v2"
import {Form, Formik} from "formik"
import * as Yup from 'yup';
import styled from '@emotion/styled';
import {TrainingDay} from "../../training.interface";
import {ExerciseGroupType} from "../../../routines/routine.utils";
import {TrainingNormalExerciseGroupForm} from "./ExerciseGroupForm/TrainingNormalExerciseGroupForm";
import {clone} from "../../../shared/lib/@consus/js-utils/ObjectUtils";
import {TrainingSuperSetExerciseGroupForm} from "./ExerciseGroupForm/TrainingSuperSetExerciseGroupForm";

/** @jsxImportSource @emotion/react */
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

const StyledLoaderWrapper = styled(LoaderWrapper as any)`
  button, .loader {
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
        setSubmitting(true);
        try {
            await onSubmit(values);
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
                    <StyledLoaderWrapper loading={isSubmitting}>
                        <Button type={'submit'} onClick={handleSubmit}>Guardar cambios del día</Button>
                    </StyledLoaderWrapper>
                </Container>
            </Form>
        )}
    </Formik>
}

import {Button, Divider, LoaderWrapper, Text} from "@consus/react-ui-v2"
import {Form, Formik} from "formik"
import * as Yup from 'yup';
import PropTypes from 'prop-types';
import {FormInput, StandardValidations} from "@consus/react-forms-v2";
import styled from '@emotion/styled';
import {TrainingDay} from "../../training.interface";
import {ExerciseGroupType, renderExerciseGroupType} from "../../../routines/routine.utils";
import {css} from "@emotion/react";
import {Sets} from "../../../routines/components/Sets";
import {ExerciseMedia} from "../../../exercises/components/ExerciseMedia";
import {TrainingNormalExerciseGroupForm} from "./TrainingNormalExerciseGroupForm";
import { clone } from "../../../shared/lib/@consus/js-utils/ObjectUtils";

/** @jsxImportSource @emotion/react */
const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({theme}: any) => theme.spacing.md}px;
`

const ExerciseGroupContainer = styled.div<{ type: ExerciseGroupType }>`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
  position: relative;

  & > p {
    display: none;
  }

  ${({type, theme}: any) =>
          type === ExerciseGroupType.SUPER_SET &&
          css`
            margin-top: ${theme.spacing.xxs}px;
            margin-left: -${theme.spacing.xs}px;
            margin-right: -${theme.spacing.xs}px;
            border-top: ${theme.border};
            border-bottom: ${theme.border};
            padding: ${theme.spacing.xs}px;
            padding-top: ${theme.spacing.sm}px;

            & > p {
              display: inherit;
            }
          `}
`

const BorderTitle = styled(Text)`
  position: absolute;
  background-color: white;
  top: -8px;
`

const ExerciseContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: row;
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
    onSubmit: (values: any) => Promise<void>;
}

const validationSchema = () => Yup.object().shape({});

export const TrainingDayForm = ({
                                    day,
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
                                            exerciseGroup={exerciseGroup}/> : <div></div>
                                    }
                                    <Divider />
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

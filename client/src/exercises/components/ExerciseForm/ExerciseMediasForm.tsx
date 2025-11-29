
import styled from 'styled-components';
import { FormInputFileOrUrl } from "../../../shared/lib/@consus/react-forms/FormInputFileOrUrl";
import * as Yup from 'yup';
import { FieldArray } from 'formik';
import { Media } from "../../exercise.interface";
import { Card, InteractiveRemoveButton, mobileMediaQuery, FlexContainer } from "@consus/react-ui";
import { ExerciseImage } from "../ExerciseImage";
import { FormInput } from '@consus/react-forms';
import { ExerciseVideo } from "./ExerciseVideo";
import { NewItemButtonCard } from "../../../shared/lib/@consus/react-ui/NewItemButtonCard";
import { ExerciseVideoForm } from './ExerciseVideoForm';

const MediaContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-gap: ${({ theme }: any) => theme.spacing.sm}px;

  ${mobileMediaQuery} {
    grid-template-columns: 1fr;
  }
`

const StyledExerciseImage = styled(ExerciseImage)`
  border: ${({ theme }: any) => theme.border};
  border-radius: ${({ theme }: any) => theme.borderRadius}px;
`


const MediaControl = styled(Card)`
  position: relative;
  display: grid;
  gap: ${({ theme }: any) => theme.spacing.xs}px;
  grid-template-rows: 320px auto;
  height: fit-content;
  
  span {
    height: 24px;
    .children {
      display: none
    }
  }
`

const NewMediaButton = styled(NewItemButtonCard)`
  min-height: 428px;
  height: auto;
  width: 100%;
  box-sizing: border-box;
`

export const mediaValidationSchema = Yup.object().shape({
    images: Yup.array().max(10),
    videos: Yup.array().max(10),
})

export const ExerciseMediasForm = () => {
    return (<>
        <MediaContainer>
            <FieldArray name={'images'}>
                {
                    ({ form, push, remove }) => (
                        <FlexContainer direction='column'>
                            {
                                form.values.images.map((image: Media, i: number) => (
                                    <MediaControl key={`image${i}`}>
                                        <InteractiveRemoveButton onClick={() => remove(i)} onCorner type={'button'} />
                                        <StyledExerciseImage image={image} name={`image${i}`} fit='contain'/>
                                        <FormInputFileOrUrl fileName={`images.${i}.file`} urlName={`images.${i}.url`} />
                                    </MediaControl>
                                ))
                            }
                            <NewMediaButton onClick={() => push({ url: '', file: '' })} title={'Nueva imagen'} />
                        </FlexContainer>
                    )
                }
            </FieldArray>
            <FieldArray name={'videos'}>
                {
                    ({ form, push, remove }) => (
                        <FlexContainer direction='column'>
                            {
                                form.values.videos.map((video: Media, i: number) => (
                                    <ExerciseVideoForm video={video} index={i} remove={remove} />
                                ))
                            }
                            <NewMediaButton onClick={() => push('')} title={'Nuevo video'} />
                        </FlexContainer>
                    )
                }
            </FieldArray>
        </MediaContainer>

    </>)
};

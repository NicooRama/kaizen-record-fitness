import styled from 'styled-components';
import {FormInputFileOrUrl} from "../../../shared/lib/@consus/react-forms/FormInputFileOrUrl";
import * as Yup from 'yup';
import {FieldArray} from 'formik';
import {Image} from "../../exercise.interface";
import {Card, InteractiveRemoveButton, mobileMediaQuery,} from "@consus/react-ui";
import {ExerciseImage} from "../ExerciseImage";
import {FormInput} from '@consus/react-forms';
import {ExerciseVideo} from "./ExerciseVideo";
import {NewItemButtonCard} from "../../../shared/lib/@consus/react-ui/NewItemButtonCard";
import {useFormikContext} from 'formik';

const MediaContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: ${({theme}: any) => theme.spacing.sm}px;

  ${mobileMediaQuery} {
    grid-template-columns: 1fr;
  }
`

const StyledExerciseImage = styled(ExerciseImage)`
  border: ${({theme}: any) => theme.border};
  border-radius: ${({theme}: any) => theme.borderRadius}px;
`

const ExerciseVideoContainer = styled.div`
  border: ${({theme}: any) => theme.border};
  border-radius: ${({theme}: any) => theme.borderRadius}px;
  display: flex;
  justify-content: center;
  align-items: center;
`

const MediaControl = styled(Card)`
  position: relative;
  display: grid;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  grid-template-rows: 320px auto;
  height: fill-available;
  
  span {
    height: 24px;
    .children {
      display: none
    }
  }
`

const NewMediaButton = styled(NewItemButtonCard)`
  min-height: 320px;
`

export const mediaValidationSchema = Yup.object().shape({
    images: Yup.array().max(10),
    videos: Yup.array().max(10),
})

export const ExerciseMediasForm = () => {
    const {values} = useFormikContext();
    console.log(values);

    return (<>
        <MediaContainer>
            <FieldArray name={'images'}>
                {
                    ({form, push, remove}) => (
                        <>
                            {
                                form.values.images.map((image: Image, i: number) => (
                                    <MediaControl key={`image${i}`}>
                                        <InteractiveRemoveButton onClick={() => remove(i)} onCorner type={'button'} />
                                        <StyledExerciseImage image={image} name={`image${i}`}/>
                                        <FormInputFileOrUrl fileName={`images.${i}.file`} urlName={`images.${i}.url`}/>
                                    </MediaControl>
                                ))
                            }
                            <NewMediaButton onClick={() => push({url: '', file: ''})} title={'Nueva imagen'} />
                        </>
                    )
                }
            </FieldArray>
            <FieldArray name={'videos'}>
                {
                    ({form, push, remove}) => (
                        <>
                            {
                                form.values.videos.map((video: any, i: number) => (
                                    <MediaControl key={`video${i}`}>
                                        <InteractiveRemoveButton onClick={() => remove(i)} onCorner type={'button'}/>
                                        <ExerciseVideoContainer>
                                            <ExerciseVideo video={video.url || video.file} />
                                        </ExerciseVideoContainer>
                                        <FormInputFileOrUrl
                                            fileName={`videos.${i}.file`}
                                            urlName={`videos.${i}.url`}
                                            urlLabel={'Url Video'}
                                            fileLabel={'Subir video'}
                                            accept={'video/*'}
                                            maxSize={200}
                                        />
                                    </MediaControl>
                                ))
                            }
                            <NewMediaButton onClick={() => push({url: '', file: ''})} title={'Nuevo video'} />
                        </>
                    )
                }
            </FieldArray>
        </MediaContainer>

    </>)
};

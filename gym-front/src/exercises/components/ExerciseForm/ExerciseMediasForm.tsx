/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {FormInputFileOrUrl} from "../../../shared/lib/@consus/react-forms-v2/FormInputFileOrUrl";
import * as Yup from 'yup';
import {FieldArray} from 'formik';
import {Image} from "../../exercise.interface";
import {
    Card,
    fontAwesomeToIcon,
    Icon,
    InteractiveRemoveButton,
    mobileMediaQuery,
    Text,
} from "@consus/react-ui-v2";
import {ExerciseImage} from "../ExerciseImage";
import {faPlus} from "@fortawesome/free-solid-svg-icons";
import { FormInput } from '@consus/react-forms-v2';
import {ExerciseVideo} from "./ExerciseVideo";

const MediaContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: ${({theme}: any) => theme.spacing.sm}px;

  ${mobileMediaQuery} {
    grid-template-columns: 1fr;
  }
`

interface Props {
}

const NewMediaButton = styled(Card)`
  display: grid;
  grid-template-rows: 1fr;
  height: fill-available;
  min-height: 320px;
  
  place-items: center;
  place-content: center;
  cursor: pointer;
  
  & > div {
    display: flex;
    flex-direction: column;
    gap: ${({theme}: any) => theme.spacing.xs}px;
    align-items: center;
  }
  
  &:hover {
    background-color: ${({theme}: any) => theme.colors.gray.normal};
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

export const mediaValidationSchema = Yup.object().shape({
    images: Yup.array().max(10),
    videos: Yup.array().max(10),
})

export const ExerciseMediasForm = ({}: Props) => {
    return (<>
        <MediaContainer>
            <FieldArray name={'images'}>
                {
                    ({form, push, remove}) => (
                        <>
                            {
                                form.values.images.map((image: Image, i: number) => (
                                    <MediaControl key={`image${i}`}>
                                        <InteractiveRemoveButton onClick={() => remove(i)} onCorner />
                                        <StyledExerciseImage image={image} name={`image${i}`}/>
                                        <FormInputFileOrUrl fileName={`images.${i}.file`} urlName={`images.${i}.url`}/>
                                    </MediaControl>
                                ))
                            }
                            <NewMediaButton role={'button'} onClick={() => push({url: '', file: ''})}>
                                <div>
                                    <Text size={'md'} color={'fade'}>Nueva imagen</Text>
                                    <Icon icon={fontAwesomeToIcon(faPlus)} />
                                </div>
                            </NewMediaButton>
                        </>
                    )
                }
            </FieldArray>
            <FieldArray name={'videos'}>
                {
                    ({form, push, remove}) => (
                        <>
                            {
                                form.values.videos.map((video: string, i: number) => (
                                    <MediaControl key={`video${i}`}>
                                        <InteractiveRemoveButton onClick={() => remove(i)} onCorner />
                                        <ExerciseVideoContainer>
                                            <ExerciseVideo video={video} />
                                        </ExerciseVideoContainer>
                                        <FormInput name={`videos.${i}`} type={'url'}/>
                                    </MediaControl>
                                ))
                            }
                            <NewMediaButton role={'button'} onClick={() => push('')}>
                                <div>
                                    <Text size={'md'} color={'fade'}>Nuevo video</Text>
                                    <Icon icon={fontAwesomeToIcon(faPlus)} />
                                </div>
                            </NewMediaButton>
                        </>
                    )
                }
            </FieldArray>
        </MediaContainer>

    </>)
};

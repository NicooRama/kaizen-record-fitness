/** @jsxImportSource @emotion/react */

import {Card, Tag, Text} from "@consus/react-ui-v2";
import styled from "@emotion/styled";
import {Exercise} from "../exercise.interface";
import {ModalityIcon} from "./ModalityIcon";
import {toName} from "../../statics/static.utils";
import {ExerciseMedia} from "./ExerciseMedia";
import {MainMuscleTag} from "./MainMuscleTag";
import {ExerciseSecondaryTag} from "./ExerciseSecondaryTag";

interface Props {
    exercise: Exercise;
    onClick: (exercise: Exercise) => void;
}

const StyledCard = styled(Card)`
  display: grid;
  grid-template-rows: auto 1fr auto auto;
  gap: ${({theme}: any) => theme.spacing.sm}px;
  height: fill-available;
  align-items: center;
`

const TagContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-wrap: wrap;
`

const RequiredEquipmentsContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-wrap: wrap;
`

const HeaderContainer = styled.div`
    display: flex;
  align-items: start;
  flex-direction: row;
  gap: ${({theme}: any) => theme.spacing.xs}px;
`

const IconsContainer = styled.div`
  margin-left: auto;
  display: flex;
  align-items: center;
  justify-items: start;
  flex-direction: column;
  gap: ${({theme}: any) => theme.spacing.xs}px;
`

export const ExerciseCard = ({exercise, onClick}: Props) => {
    return (<StyledCard>
        <HeaderContainer onClick={() => onClick(exercise)}>
            <Text size={'sm'} weight={'semiBold'}>{exercise.name}</Text>
            <IconsContainer>
                {
                    exercise.modalities.map((modality) => <ModalityIcon key={modality.name} name={modality.name} />)
                }
            </IconsContainer>
        </HeaderContainer>
        <ExerciseMedia exercise={exercise} />
        <TagContainer>
            {/** @ts-ignore **/}
            <MainMuscleTag>{exercise.mainMuscle.name}</MainMuscleTag>
            {
                /** @ts-ignore **/
                exercise.secondaryMuscles.map((secondaryMuscle) => <ExerciseSecondaryTag
                    key={secondaryMuscle.name}>{secondaryMuscle.name}</ExerciseSecondaryTag>)
            }
        </TagContainer>
        {
            /** @ts-ignore **/
            exercise.action && <ExerciseSecondaryTag>{toName(exercise.action)}</ExerciseSecondaryTag>
        }
        {
            exercise.requiredEquipments.length > 0 && <RequiredEquipmentsContainer>
                <Text size={'xs'}>Necesitas: {exercise.requiredEquipments.map(toName).join(', ')}</Text>
            </RequiredEquipmentsContainer>
        }
    </StyledCard>)
};

/** @jsxImportSource @emotion/react */

import {Card, Tag, Text} from "@consus/react-ui-v2";
import styled from "@emotion/styled";
import {Exercise} from "../exercise.interface";
import {ModalityIcon} from "./ModalityIcon";
import {toName} from "../../statics/static.utils";
import {ExerciseMedia} from "./ExerciseMedia";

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

const MainMuscle = styled(Tag)`
  display: flex;
  align-items: center;
  width: fit-content;
  color: ${({theme}: any) => theme.colors.text};
`

MainMuscle.defaultProps = {color: 'primary.lightest'}

const SecondaryTag = styled(Tag)`
  display: flex;
  width: fit-content;
  background-color: transparent;
  border: ${({theme}: any) => theme.border};
  border-color: ${({theme}: any) => theme.colors.primary.normal};
  color: ${({theme}: any) => theme.colors.primary.normal};
  font-weight: ${({theme}: any) => theme.font.weight.semiBold};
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
            <MainMuscle>{exercise.mainMuscle.name}</MainMuscle>
            {
                /** @ts-ignore **/
                exercise.secondaryMuscles.map((secondaryMuscle) => <SecondaryTag
                    key={secondaryMuscle.name}>{secondaryMuscle.name}</SecondaryTag>)
            }
        </TagContainer>
        {
            /** @ts-ignore **/
            exercise.action && <SecondaryTag>{toName(exercise.action)}</SecondaryTag>
        }
        {
            exercise.requiredEquipments.length > 0 && <RequiredEquipmentsContainer>
                <Text size={'xs'}>Necesitas: {exercise.requiredEquipments.map(toName).join(', ')}</Text>
            </RequiredEquipmentsContainer>
        }
    </StyledCard>)
};

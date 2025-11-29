

import { Card, DraggableCard, If, Text, Divider, FlexContainer, GridContainer } from "@consus/react-ui";
import styled from "styled-components";
import { Exercise } from "../../exercise.interface";
import { toName } from "../../../statics/static.utils";
import { ExerciseMedia } from "../ExerciseMedia";
import { MainTag } from "../MainTag";
import { SecondaryTag } from "../SecondaryTag";
import { css } from "styled-components";
import { CardHeader } from "../../../core/components/CardHeader";
import { ExerciseSecondaryMusclesButton } from "../ExerciseSecondaryMusclesButton";
import { ExerciseImage } from "../ExerciseImage";

interface Props {
  exercise: Exercise;
  draggable?: boolean;
  className?: '';
  onClick: (event: any, exercise: Exercise) => void;
}

const baseCss = (theme: any) => css`
  display: grid;
  grid-template-rows: auto 1fr auto auto;
  gap: 0;
  height: fill-available;
  align-items: center;
  white-space: pre-wrap;
  padding: 0;
  height: 100%;
`

const StyledDraggableCard = styled(DraggableCard as any)`
  ${({ theme }: any) => baseCss(theme)};
`

const StyledCard = styled(Card)`
  ${({ theme }: any) => baseCss(theme)};
`

const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }: any) => theme.spacing.sm}px;
  padding: ${({ theme }: any) => theme.spacing.sm}px;
  align-self: flex-end;
  height: 100%;
  box-sizing: border-box;
`

const TagContainer = styled.div`
  display: flex;
  gap: ${({ theme }: any) => theme.spacing.xs}px;
  flex-wrap: wrap;
`

const RequiredEquipmentsContainer = styled.div`
  display: flex;
  gap: ${({ theme }: any) => theme.spacing.xs}px;
  flex-wrap: wrap;
`

const StyledText = styled(Text)`
  flex: 1;
  justify-content: center;
  align-content: center;
`

const imageHeight = 300;

const StyledExerciseImage = styled(ExerciseImage)`
  height: ${imageHeight}px;
  min-height: ${imageHeight}px;
  img {
    height: ${imageHeight}px;
    min-height: ${imageHeight}px;
  }
`

const InfoContainer = styled(FlexContainer).attrs({ direction: 'column', gap: 'xs' })`
  flex: 1;
`

export const ExerciseCard = ({ exercise, draggable = false, className = '', onClick }: Props) => {
  const Container = draggable ? StyledDraggableCard : StyledCard;

  const emptyEquipments = exercise.requiredEquipments.length === 0;
  const emptyText = 'Sin especificar';

  return (<Container className={`exercise-card ${className}`} dragId={exercise._id as string}>
    <>
      {/* <ExerciseMedia exercise={exercise} /> */}
      <StyledExerciseImage image={exercise.images?.[0]} name={exercise.name} key={exercise.name} />
      <CardContent>
        <CardHeader entity={exercise} onClick={onClick} />
        <Divider />
        <GridContainer columns={2}>
          <InfoContainer>
            <Text size='sm' weight='500'>Músculos</Text>
            <TagContainer>
              {exercise.mainMuscle ? (
                <SecondaryTag>{exercise.mainMuscle.name}</SecondaryTag>
              ) : (
                <StyledText size='xs' color='fade'>Sin especificar</StyledText>
              )}
              <If condition={exercise.secondaryMuscles.length > 0}>
                <ExerciseSecondaryMusclesButton secondaryMuscles={exercise.secondaryMuscles} />
              </If>
            </TagContainer>
          </InfoContainer>
          <InfoContainer>
            <Text size='sm' weight='500'>Acción</Text>
            {
              exercise.action ? <SecondaryTag>{toName(exercise.action)}</SecondaryTag> : <StyledText size='xs' color='fade'>Sin especificar</StyledText>
            }
          </InfoContainer>
        </GridContainer>
        <Divider />
        <InfoContainer>
          <Text size='sm' weight='500'>Equipamiento</Text>
          <RequiredEquipmentsContainer>
            <Text size={'xs'} color={emptyEquipments ? 'fade' : 'solid'}>{emptyEquipments ? emptyText : exercise.requiredEquipments.map(toName).join(', ')}</Text>
          </RequiredEquipmentsContainer>
        </InfoContainer>
      </CardContent>
    </>
  </Container>)
};

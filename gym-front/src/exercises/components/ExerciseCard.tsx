/** @jsxImportSource @emotion/react */

import {Card, DraggableCard, Tag, Text} from "@consus/react-ui-v2";
import styled from "@emotion/styled";
import {Exercise} from "../exercise.interface";
import {ModalityIcon} from "./ModalityIcon";
import {toName} from "../../statics/static.utils";
import {ExerciseMedia} from "./ExerciseMedia";
import {MainTag} from "./MainTag";
import {SecondaryTag} from "./SecondaryTag";
import { css } from "@emotion/react";
import {CardHeader} from "../../core/components/CardHeader";

interface Props {
    exercise: Exercise;
    draggable?: boolean;
    className?: '';
    onClick: (event: any, exercise: Exercise) => void;
}

const baseCss = (theme: any) => css`
  display: grid;
  grid-template-rows: auto 1fr auto auto;
  gap: ${theme.spacing.sm}px;
  height: fill-available;
  align-items: center;
  white-space: pre-wrap;  
`

const StyledDraggableCard = styled(DraggableCard as any)`
  ${({theme}: any) => baseCss(theme)};
`

const StyledCard = styled(Card)`
  ${({theme}: any) => baseCss(theme)};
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

export const ExerciseCard = ({exercise, draggable = false, className = '', onClick}: Props) => {
    const Container = draggable ? StyledDraggableCard : StyledCard;

    return (<Container className={`exercise-card ${className}`} dragId={exercise._id as string}>
        <>
            <CardHeader entity={exercise} onClick={onClick} />
            <ExerciseMedia exercise={exercise} />
            <TagContainer>
                {/** @ts-ignore **/}
                <MainTag>{exercise.mainMuscle.name}</MainTag>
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
        </>
    </Container>)
};

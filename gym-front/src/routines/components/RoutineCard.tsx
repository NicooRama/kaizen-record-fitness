/** @jsxImportSource @emotion/react */
import {Card, CardFooter, Description, mobileMediaQuery, Text} from '@consus/react-ui-v2';
import styled from '@emotion/styled';
import {Routine, RoutineDay} from '../routine.interface';
import {ExerciseGroupType, renderExerciseGroupType, renderType} from "../routine.utils";
import {SecondaryTag} from "../../exercises/components/SecondaryTag";
import {MainTag} from "../../exercises/components/MainTag";
import {Sets} from "./Sets";
import {css} from "@emotion/react";
import {DayHeader} from "./details/DayHeader";
import {PrincipalDivider} from "./details/PrincipalDivider";

const StyledCard = styled(Card)`
  padding: 0;
  display: flex;
  flex-direction: column;
`

const Container = styled.div`
  overflow-y: auto;
  overflow-x: hidden;
  
  display: flex;
  padding: ${({theme}: any) => theme.spacing.md}px;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;

  & > div > p {
    margin: 0;
  }
`

const Tags = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  margin-left: auto;

  button {
    padding: ${({theme}: any) => theme.spacing.xxs}px;
  }
`

const DaysContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

const DayContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;

  border: ${({theme}: any) => theme.border};
  border-radius: ${({theme}: any) => theme.borderRadius}px;
  padding: ${({theme}: any) => theme.spacing.xs}px;
`

const ExerciseGroupsContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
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

const StyledSets = styled(Sets)`
  flex-shrink: 0;
  margin-left: auto;
`

const HeaderContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: row;
  align-items: center;
  padding-bottom: ${({theme}: any) => theme.spacing.xxs}px;

  p {
    cursor: pointer;
  }
  
  ${mobileMediaQuery} {
    flex-direction: column;
    align-items: self-start;
    & > div {
      margin-left: 0;
    }
  }
`

interface Props {
    routine: Routine;
    onDetailsClick: () => void;
    onRemove: (routine: Routine) => Promise<void>;
    showControlButtons?: boolean;
    className?: string;
}

export const RoutineCard = ({
                                routine,
                                onDetailsClick,
                                showControlButtons = true,
                                onRemove,
    className = '',
}: Props) => {
    return (<StyledCard className={`routine-card ${className}`}>
        <Container>
            <HeaderContainer>
                <Text size={'sm'} weight={'semiBold'}>{routine.name}</Text>
                <Tags>
                    <MainTag>
                        {routine.goal}
                    </MainTag>
                    <SecondaryTag>
                        {renderType(routine.type)}
                    </SecondaryTag>
                </Tags>
            </HeaderContainer>
            <PrincipalDivider/>
            {
                routine.description && <Description content={routine.description}/>
            }
            <DaysContainer>
                {
                    routine.days.map((day: RoutineDay, index: number) => <DayContainer key={`day${index}`}>
                        <DayHeader day={day} index={index} />
                        <ExerciseGroupsContainer>
                            {
                                day.exerciseGroups.map((exerciseGroup) => (
                                    <ExerciseGroupContainer type={exerciseGroup.type as ExerciseGroupType}>
                                        <BorderTitle
                                            size={'xxs'}>{renderExerciseGroupType(exerciseGroup.type)}</BorderTitle>
                                        {exerciseGroup.exercises.map((exercise) => (
                                            <ExerciseContainer>
                                                <Text size={'xs'}>
                                                    {exercise.base.name}
                                                </Text>
                                                <StyledSets sets={exercise.sets}/>
                                            </ExerciseContainer>
                                        ))}
                                    </ExerciseGroupContainer>
                                ))
                            }
                        </ExerciseGroupsContainer>
                    </DayContainer>)
                }
            </DaysContainer>
        </Container>
        <CardFooter editLink={`/rutinas/${routine._id}/editar`}
                    actionText={'Ver detalle'}
                    showActionButton={true}
                    showRemoveButton={showControlButtons}
                    onActionClick={onDetailsClick}
                    confirmationRemoveMessage={'¿Estás seguro que querés eliminar la rutina?'}
                    editTitle={"Editar rutina"} removeTitle={"Eliminar rutina"} onClickRemove={async() => await onRemove(routine)}/>
    </StyledCard>)
};

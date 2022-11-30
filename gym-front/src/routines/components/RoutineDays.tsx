/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {RoutineDay} from "../routine.interface";
import {DayHeader} from "./details/DayHeader";
import {ExerciseGroupType, renderExerciseGroupType} from "../routine.utils";
import {Text} from "@consus/react-ui-v2";
import {css} from "@emotion/react";
import {Sets} from "./Sets";

const Container = styled.div`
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

interface Props {
    days: RoutineDay[];
    className?: string;
}

export const RoutineDays = ({
                                days,
                                className = ''
                            }: Props) => {
    return (<Container className={className}>
        {
            days.map((day: RoutineDay, index: number) => <DayContainer key={`day${index}`}>
                <DayHeader day={day} index={index}/>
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
    </Container>)
};

/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {TrainingDay} from "../../training.interface";
import {ExerciseGroupType, renderExerciseGroupType} from "../../../routines/routine.utils";
import {css} from "@emotion/react";
import {fontAwesomeToIcon, Icon, mobileMediaQuery, Text, ThemeColorIndex} from "@consus/react-ui-v2";
import {PerformedSets} from "./PerformedSets";
import {NextSetButtons} from "./NextSetButtons";
import { Link } from 'react-router-dom';

const Container = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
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
  display: grid;
  grid-template-columns: auto auto;
  grid-gap: ${({theme}: any) => theme.spacing.xs}px;
  align-items: center;
  
  ${mobileMediaQuery} {
      grid-template-columns: 1fr;
  }
`

const ExerciseNameContainer = styled.div`
    display: flex;
  align-items: center;
  gap: ${({theme}: any) => theme.spacing.xxs}px;
  
  a {
    text-decoration: none;
    &:hover {
      text-decoration: underline;
      text-decoration-color: ${({theme}: any) => theme.colors.primary.normal};
    }
  }
`

const StyledPerformedSets = styled(PerformedSets)`
  flex-shrink: 0;
  margin-left: auto;
  
  ${mobileMediaQuery} {
      margin-left: 0;
  }
`
interface Props {
    className?: string;
    trainingDay: TrainingDay
}

export const TrainingDayDetails = ({trainingDay, className = ''}: Props) => {
    return (<Container className={className}>
        <ExerciseGroupsContainer>
            {
                trainingDay.exerciseGroups.map((exerciseGroup) => (
                    <ExerciseGroupContainer type={exerciseGroup.type as ExerciseGroupType}>
                        <BorderTitle
                            size={'xxs'}>{renderExerciseGroupType(exerciseGroup.type)}</BorderTitle>
                        {exerciseGroup.exercises.map((exercise) => {
                            const nextSetButtonConfig = exercise.nextSet && NextSetButtons.find(config => config.value === exercise.nextSet);

                            return (
                                <ExerciseContainer>
                                    <ExerciseNameContainer>
                                        <Link to={`/ejercicios/${exercise.base._id}`}>
                                            <Text size={'xs'}>
                                                {exercise.base.name}
                                            </Text>
                                        </Link>
                                        {
                                            nextSetButtonConfig && <Icon icon={fontAwesomeToIcon(nextSetButtonConfig.icon)}
                                                                         color={nextSetButtonConfig.color as ThemeColorIndex}
                                                                         width={16}
                                                                         height={16}
                                                                         title={`La siguiente vez que hagas este ejercicio ${nextSetButtonConfig.text.toLowerCase()} el peso`}
                                            />
                                        }
                                    </ExerciseNameContainer>
                                    <StyledPerformedSets sets={exercise.performedSets}/>
                                </ExerciseContainer>
                            )
                        })}
                    </ExerciseGroupContainer>
                ))
            }
        </ExerciseGroupsContainer>
    </Container>)
};

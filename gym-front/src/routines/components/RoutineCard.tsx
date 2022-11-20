/** @jsxImportSource @emotion/react */
import {Card, Description, Text} from '@consus/react-ui-v2';
import styled from '@emotion/styled';
import {Routine, RoutineDay} from '../routine.interface';
import {CardHeader} from "../../core/components/CardHeader";
import {renderExerciseGroupType, renderSerieType, renderSetType, renderType} from "../routine.utils";
import {SecondaryTag} from "../../exercises/components/SecondaryTag";
import {MainTag} from "../../exercises/components/MainTag";

const Container = styled(Card)`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;

  & > div > p {
    margin: 0;
  }
`

const Tags = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
`

const DayContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

const ExerciseGroupsContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

const ExerciseContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

interface Props {
    routine: Routine;
    onClick: (event: any, routine: Routine) => void;
}

export const RoutineCard = ({routine, onClick}: Props) => {
    return (<Container>
        <CardHeader entity={routine} onClick={onClick}/>
        {
            routine.description && <Description content={routine.description}/>
        }
        <Tags>
            <MainTag>
                {routine.goal}
            </MainTag>
            <SecondaryTag>
                {renderType(routine.type)}
            </SecondaryTag>
        </Tags>
        <div>
            {
                routine.days.map((day: RoutineDay, index: number) => <DayContainer key={`day${index}`}>
                    <Text size={'xs'}>Día {index + 1}</Text>
                    { day.description }
                    <Tags>
                        <MainTag>{renderSerieType(day.serieType)}</MainTag>
                        {
                            day.roundsQuantity && <SecondaryTag><>{day.roundsQuantity} rondas</></SecondaryTag>
                        }
                    </Tags>
                    <ExerciseGroupsContainer>
                        {
                            day.exerciseGroups.map((exerciseGroup) => (
                                <div>
                                    {renderExerciseGroupType(exerciseGroup.type)}
                                    {exerciseGroup.exercises.map((exercise) => (
                                        <ExerciseContainer>
                                            {exercise.base.name}
                                            {
                                                exercise.description
                                            }
                                            {
                                                exercise.sets.map((set) => (
                                                    <div>
                                                        {set.quantity}
                                                        {renderSetType(set.type)}
                                                    </div>
                                                ))
                                            }
                                        </ExerciseContainer>
                                    ))}
                                    {exerciseGroup.rest}
                                </div>
                            ))
                        }
                    </ExerciseGroupsContainer>
                    { day.rest.time }
                    { day.rest.description }
                </DayContainer>)
            }
        </div>
    </Container>)
};

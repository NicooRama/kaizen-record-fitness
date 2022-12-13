/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {useSelectedTraining, useUpdateTraining} from "./training.hooks";
import {useParams} from "react-router-dom";
import {Collapse, Container, Divider, PlusButton, Text} from '@consus/react-ui-v2';
import {RoutineDaysCollapse} from "../routines/components/RoutineDaysCollapse";
import {createTrainingDays, splitDaysInWeeks} from "./training.utils";
import {clone} from '../shared/lib/@consus/js-utils/ObjectUtils';
import {TrainingDay} from "./training.interface";
import {TracingDay} from "./components/TracingTraining/TracingDay";

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({theme}: any) => theme.spacing.sm}px;
`

const StyledRoutineDaysCollapse = styled(RoutineDaysCollapse)`
  background-color: white;
`

const StyledPlusButton = styled(PlusButton)`
  width: fit-content;
`

const TracingDayContainer = styled(Content)`
  padding-top: ${({theme}: any) => theme.spacing.xs}px;

`

const WeekContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.sm}px;
  flex-direction: column;
`

const WeekHeaderContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({theme}: any) => theme.spacing.xxs}px;
  width: 100%;
`

const WeekHeader = ({weekIndex}: { weekIndex: number }) => (
    <WeekHeaderContainer>
        <Text size={'xs'} weight={'semiBold'}>Semana {weekIndex + 1}</Text>
        <Divider/>
    </WeekHeaderContainer>
)

export const TracingTrainingPage = () => {
    const params = useParams<{ id: string }>();
    const [training, loading] = useSelectedTraining(params.id);
    const [updateTraining, updating] = useUpdateTraining(false);

    const addCyclicDays = async () => {
        const updatedTraining = clone(training);
        updatedTraining.days.push(...createTrainingDays(training.routine.days));
        await updateTraining(updatedTraining);
    }

    const saveDay = (dayIndex: number) => async (values: any) => {
        const updatedTraining = clone(training);
        updatedTraining.days[dayIndex] = values;
        await updateTraining(updatedTraining);
    }

    if (!training) return <div></div>;

    const weeks = splitDaysInWeeks(training);
    const daysPerWeek = training?.routine?.days.length;

    return (<Container>
        <Content>
            <Text size={'sm'} weight={'semiBold'}>{training.name}</Text>
            <StyledRoutineDaysCollapse routine={training.routine}/>
            <StyledPlusButton variant={'secondary'} onClick={addCyclicDays}>Agregar semana</StyledPlusButton>
            {
                weeks.map((week: any, weekIndex: number) => (
                    <WeekContainer>
                        <Collapse title={() => <WeekHeader weekIndex={weekIndex}/>} initialOpen={false}>
                            <TracingDayContainer>
                                {
                                    week.map((trainingDay: TrainingDay, dayIndex: number) => (
                                        <TracingDay trainingDay={trainingDay} index={dayIndex}
                                                    saveDay={saveDay(dayIndex + (weekIndex * daysPerWeek))}/>
                                    ))
                                }
                            </TracingDayContainer>
                        </Collapse>
                    </WeekContainer>
                ))
            }
        </Content>
    </Container>)
};

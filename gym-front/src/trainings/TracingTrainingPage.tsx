/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {useSelectedTraining, useUpdateTraining} from "./training.hooks";
import {useParams} from "react-router-dom";
import {Button, Card, Container, LoaderWrapper, PlusButton, Text} from '@consus/react-ui-v2';
import {RoutineDaysCollapse} from "../routines/components/RoutineDaysCollapse";
import {createTrainingDay, createTrainingDays} from "./training.utils";
import { clone } from '../shared/lib/@consus/js-utils/ObjectUtils';
import {TrainingDay} from "./training.interface";
import {DayHeader} from "../routines/components/details/DayHeader";
import {TrainingDayForm} from "./components/TracingTraining/TrainingDayForm";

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

const DayContainer = styled(Card)`
    background-color: white;
`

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

    if(!training) return <div></div>;

    return (<Container>
        <Content>
            <Text size={'sm'} weight={'semiBold'}>{training.name}</Text>
            <StyledRoutineDaysCollapse routine={training.routine}/>
            <StyledPlusButton variant={'secondary'} onClick={addCyclicDays}>Agregar semana</StyledPlusButton>
            {
                training.days.map((trainingDay: TrainingDay, index: number) => (
                    <DayContainer>
                        <DayHeader day={trainingDay} index={index}/>
                        <Text size={'sm'}>
                            { trainingDay.date }
                        </Text>
                        <TrainingDayForm day={trainingDay} onSubmit={saveDay(index)} />
                    </DayContainer>
                ))
            }
        </Content>
    </Container>)
};

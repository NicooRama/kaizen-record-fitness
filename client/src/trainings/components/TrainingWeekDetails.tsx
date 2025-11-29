
import {Card, Collapse} from '@consus/react-ui';
import styled from 'styled-components';
import {TrainingDay} from '../training.interface';
import {TrainingDayDetails} from "./TracingTraining/TrainingDayDetails";
import {DayHeader} from "../../routines/components/details/DayHeader";

const Container = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.md}px;
  flex-direction: column;
  padding-top: ${({theme}: any) => theme.spacing.xs}px;
`

const TrainingDayContainer = styled(Card)`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xxs}px;
  flex-direction: column;
  box-shadow: none;
  padding: ${({theme}: any) => theme.spacing.xs}px;
`

interface Props {
    number: number;
    week: TrainingDay[];
    initialOpen: boolean;
    allowWeekDetails?: boolean;
}

export const TrainingWeekDetails = ({
                                        number,
                                        week,
                                        initialOpen,
                                        allowWeekDetails = true
                                    }: Props) => {
    return (
        <Collapse title={`Semana ${number}`} titleProps={{weight: 'semiBold', size: 'sm'}} initialOpen={initialOpen} showArrow={allowWeekDetails}>
            <Container>
                {week.map((trainingDay: TrainingDay, index: number) => (
                    <TrainingDayContainer key={`w${number}day${index + 1}`}>
                        <DayHeader day={trainingDay} index={index}/>
                        <TrainingDayDetails trainingDay={trainingDay}/>
                    </TrainingDayContainer>
                ))}
            </Container>
        </Collapse>)
};

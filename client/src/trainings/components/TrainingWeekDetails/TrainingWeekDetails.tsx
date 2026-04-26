import styled from 'styled-components';
import {TrainingDay} from '../../training.interface';
import {TrainingWeekHeader} from '../TrainingWeekCardHeader/TrainingWeekHeader';
import {TrainingDayPreviewCard} from '../TrainingDayPreviewCard/TrainingDayPreviewCard';

export interface TrainingWeekDetailsProps {
    days: TrainingDay[];
    number: number;
    onDayClick?: (day: TrainingDay, dayIndex: number) => void;
    className?: string;
}

const Container = styled.div`
    display: flex;
    flex-direction: column;
    gap: ${({theme}: any) => theme.spacing.md}px;
`;

const DaysContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: ${({theme}: any) => theme.spacing.xs}px;
`;

export const TrainingWeekDetails = ({days, number, onDayClick, className = ''}: TrainingWeekDetailsProps) => (
    <Container className={className}>
        <TrainingWeekHeader days={days} number={number}/>
        <DaysContainer>
            {days.map((day, index) => (
                <div key={day._id || index} onClick={() => onDayClick?.(day, index)}>
                    <TrainingDayPreviewCard day={day} number={index + 1}/>
                </div>
            ))}
        </DaysContainer>
    </Container>
);

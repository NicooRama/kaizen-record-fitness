import {Fragment, useState} from 'react';
import styled from 'styled-components';
import {useParams} from 'react-router-dom';
import {Container, Divider, PlusButton, Text} from '@consus/react-ui';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faArrowLeft} from '@fortawesome/free-solid-svg-icons';
import {useSelectedTraining, useUpdateTraining} from './training.hooks';
import {createTrainingDays, getPreviousDays, splitDaysInWeeks} from './training.utils';
import {clone} from '../shared/lib/@consus/js-utils/ObjectUtils';
import {TrainingDay} from './training.interface';
import {TracingTrainingPageContent} from './components/TracingTrainingPage/TracingTrainingPageContent';
import {TracingTrainingPageSkeleton} from './components/TracingTrainingPage/TracingTrainingPageSkeleton';
import {WeekTitleSkeleton} from './components/WeekTitleSkeleton';
import {TrainingWeekDetails} from './components/TrainingWeekDetails/TrainingWeekDetails';
import {TrainingDayForm} from './components/TrainingDayForm/TrainingDayForm';

interface SelectedDay {
    day: TrainingDay;
    globalDayIndex: number;
    weekNumber: number;
    dayNumberInWeek: number;
}

const PageContent = styled(TracingTrainingPageContent)`
    // padding: ${({theme}: any) => theme.spacing.md}px;
`;

const WeeksContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: ${({theme}: any) => theme.spacing.lg}px;
`;

const DayFormHeader = styled.div`
    display: flex;
    align-items: center;
    gap: ${({theme}: any) => theme.spacing.sm}px;
`;

const BackButton = styled.button`
    background: none;
    border: none;
    cursor: pointer;
    padding: ${({theme}: any) => theme.spacing.xs}px;
    color: ${({theme}: any) => theme.colors.typographic.fade};
    font-size: ${({theme}: any) => theme.font.size.md}px;
    display: flex;
    align-items: center;

    &:hover {
        color: ${({theme}: any) => theme.colors.typographic.solid};
    }
`;

const StyledPlusButton = styled(PlusButton)`
    width: fit-content;
`;

export const NewTracingTrainingPage = () => {
    const {id} = useParams<{id: string}>();
    const [training, loading, fetching] = useSelectedTraining(id);
    const [updateTraining, updating] = useUpdateTraining(false);

    const [selectedDay, setSelectedDay] = useState<SelectedDay | null>(null);

    if (loading) return <TracingTrainingPageSkeleton/>;
    if (!training) return null;

    const weeks: TrainingDay[][] = splitDaysInWeeks(training);
    const daysPerWeek = training.routine.days.length;

    const handleDayClick = (weekIndex: number) => (day: TrainingDay, dayIndexInWeek: number) => {
        setSelectedDay({
            day,
            globalDayIndex: weekIndex * daysPerWeek + dayIndexInWeek,
            weekNumber: weekIndex + 1,
            dayNumberInWeek: dayIndexInWeek + 1,
        });
    };

    const handleSaveDay = async (updatedDay: TrainingDay) => {
        const updatedTraining = clone(training);
        updatedTraining.days[selectedDay!.globalDayIndex] = {...updatedDay, date: new Date()};
        await updateTraining(updatedTraining);
        setSelectedDay(null);
    };

    const handleAddWeek = async () => {
        const updatedTraining = clone(training);
        updatedTraining.days.push(...createTrainingDays(training.routine.days));
        await updateTraining(updatedTraining);
    };

    if (selectedDay) {
        const previousDays = getPreviousDays(training.days as unknown as TrainingDay[], selectedDay.day);
        return (
            <Container>
                <PageContent>
                    <DayFormHeader>
                        <BackButton type="button" onClick={() => setSelectedDay(null)}>
                            <FontAwesomeIcon icon={faArrowLeft}/>
                        </BackButton>
                        <Text size={'sm'} color={'fade'}>
                            {training.name} · Semana {selectedDay.weekNumber}
                        </Text>
                    </DayFormHeader>
                    <TrainingDayForm
                        day={selectedDay.day}
                        dayNumber={selectedDay.dayNumberInWeek}
                        previousDays={previousDays}
                        onSubmit={handleSaveDay}
                    />
                </PageContent>
            </Container>
        );
    }

    return (
        <Container>
            <PageContent>
                <Text size={'sm'} weight={'semiBold'}>{training.name}</Text>
                <WeeksContainer>
                    {weeks.map((week, weekIndex) => (
                        <Fragment key={weekIndex}>
                            {weekIndex > 0 && <Divider/>}
                            <TrainingWeekDetails
                                days={week}
                                number={weekIndex + 1}
                                onDayClick={handleDayClick(weekIndex)}
                            />
                        </Fragment>
                    ))}
                </WeeksContainer>
                <StyledPlusButton variant={'secondary'} onClick={handleAddWeek}>
                    Agregar semana
                </StyledPlusButton>
                {(updating || fetching) && <WeekTitleSkeleton/>}
            </PageContent>
        </Container>
    );
};

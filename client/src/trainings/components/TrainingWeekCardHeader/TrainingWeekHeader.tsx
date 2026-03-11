import styled from "styled-components";
import {TrainingDay} from "../../training.interface";
import {FlexContainer, ProgressBar, Text} from '@consus/react-ui';
import {getCompletedExercisesQuantity, getTotalExercisesQuantity} from "../../training.utils";
import moment from "moment";
import {faCalendar} from "@fortawesome/free-regular-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";

const Container = styled.div`

`

const StyledProgressBar = styled(ProgressBar)`
    width: 150px;
`

const StyledFontAwesomeIcon = styled(FontAwesomeIcon)`
    color: ${props => props.theme.colors.typographic.fade};
`

export interface TrainingWeekHeaderProps {
    days: TrainingDay[];
    number: number;
    className?: string;
}

export const TrainingWeekHeader = ({
                                       className = '',
                                       number,
                                       days
                                   }: TrainingWeekHeaderProps) => {

    const completedExercisesCount = getCompletedExercisesQuantity(days);
    const totalExercisesCount = getTotalExercisesQuantity(days);
    const completedPercentage = Math.floor((completedExercisesCount / totalExercisesCount) * 100);

    const dates = days.map(day => day.date).sort((a, b) => a.getTime() - b.getTime());
    const lowestDate = dates[0];
    const highestDate = dates[dates.length - 1];


    const lowestDateText = lowestDate && moment(lowestDate).format('D MMM');
    const highestDateText = highestDate && moment(highestDate).format('D MMM, YYYY');

    const dateRange = lowestDate ? `${lowestDateText} ${highestDateText && `- ${highestDateText}`}` : '';

    return (
        <FlexContainer justify={'space-between'}>
            <FlexContainer direction={'column'} gap={'xs'}>
                <Text size={'xlg'} weight={'semiBold'}>Semana {number}</Text>
                <FlexContainer gap={'xxs'}>
                    <StyledFontAwesomeIcon icon={faCalendar}/>
                    <Text size={'xs'} color={'fade'}>{dateRange}</Text>
                </FlexContainer>
            </FlexContainer>
            <FlexContainer direction={'column'} gap={'xxs'} align={'flex-end'}>
                <Text size={'lg'} weight={'semiBold'}>{completedPercentage}%</Text>
                <Text size={'xs'} color={'fade'}>{completedExercisesCount}/{totalExercisesCount} ejercicios</Text>
                <StyledProgressBar color={'primary.normal'} completed={completedPercentage}/>
            </FlexContainer>
        </FlexContainer>
    )
}

import styled, {css} from "styled-components";
import {getCompletedExercisesQuantity, getTotalExercisesQuantity} from "../../training.utils";
import {getExerciseGroupsNames} from "../../../exercises/exercise.utils";
import {TrainingDay} from "../../training.interface";
import {Card, FlexContainer, Text} from "@consus/react-ui";
import moment from "moment";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCalendar, faCheckCircle} from "@fortawesome/free-regular-svg-icons";
import {faMinusCircle} from "@fortawesome/free-solid-svg-icons";

const DateContainer = styled(FlexContainer)`
    margin-left: -2px;
    color: ${props => props.theme.colors.typographic.fade};

    svg {
        font-size: 14px;
    }
`;

const StatusContainer = styled(FlexContainer<{ status: string }>)`
    width: 40px;
    height: 40px;
    border-radius: 12px;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;

    ${({theme, status}: any) =>
            status === 'completed' &&
            css`
                background-color: ${theme.colors.success.lighten};
                color: ${theme.colors.success.dark};
            `}
    
    ${({theme, status}: any) =>
            status === 'partiallyCompleted' &&
            css`
                background-color: ${theme.colors.warn.lighten};
                color: ${theme.colors.warn.dark};
            `}

    ${({theme, status}: any) =>
            status === 'notStarted' &&
            css`
                background-color: ${theme.colors.gray.darken};
                p {
                    color: ${theme.colors.gray.lightest};
                }
            `}
`;

const StyledCard = styled(Card)<{status: string}>`
    width: 100%;
    box-sizing: border-box;
    box-shadow: none;
    transition: all 0.2s ease-in-out;

    &:hover {
        cursor: pointer;
        transform: scale(1.01);
    }

    ${({theme, status}: any) =>
            status === 'completed' &&
            css`
                border: 1px solid ${theme.colors.success.dark};
            `}
    
    ${({theme, status}: any) =>
            status === 'partiallyCompleted' &&
            css`
                border: 1px solid ${theme.colors.warn.dark};
            `}
`

export interface TrainingDayPreviewCardProps {
    day: TrainingDay;
    number: number;
    className?: string;
}

export const TrainingDayPreviewCard = ({
                                           day,
                                           number,
                                           className = ''
                                       }: TrainingDayPreviewCardProps) => {
    const completedExercisesCount = getCompletedExercisesQuantity([day]);
    const totalExercisesCount = getTotalExercisesQuantity([day]);
    const exerciseGroupsNames = getExerciseGroupsNames(day);
    const progressExercisesCount = `${completedExercisesCount}/${totalExercisesCount}`
    const date = day.date && moment(day.date).format('dddd, DD [de] MMM');
    const completeAllExercises = completedExercisesCount === totalExercisesCount;

    const status = completeAllExercises ? 'completed' : completedExercisesCount > 0 ? 'partiallyCompleted' : 'notStarted';

    return (
        <StyledCard status={status}>
            <FlexContainer direction={'row'} justify={'space-between'} align={'center'}>
                <FlexContainer align={'center'}>
                    <StatusContainer status={status}>
                        {status === 'completed' && <FontAwesomeIcon icon={faCheckCircle}/>}
                        {status === 'partiallyCompleted' && <FontAwesomeIcon icon={faMinusCircle}/>}
                        {status === 'notStarted' &&
                            <Text size={'lg'} weight={'semiBold'}>{number}</Text>}
                    </StatusContainer>
                    <FlexContainer direction={'column'} gap={'xxs'}>
                        <Text size={'lg'} weight={'bold'}>
                            {exerciseGroupsNames}
                        </Text>
                        {date && <DateContainer gap={'xxs'}>
                            <FontAwesomeIcon icon={faCalendar}/>
                            <Text size={'xxs'} color={'fade'}>{date}</Text>
                        </DateContainer>}
                    </FlexContainer>
                </FlexContainer>
                <FlexContainer direction={'column'} gap={'none'} align={'flex-end'}>
                    <Text size={'sm'} weight={'semiBold'}>{progressExercisesCount}</Text>
                    <Text size={'xxs'} color={'fade'}>ejercicios</Text>
                </FlexContainer>
            </FlexContainer>
        </StyledCard>
    )
}

import styled from "styled-components";
import {TrainingDay} from "../../training.interface";
import {Badge, Card, FlexContainer, GridContainer, Text} from "@consus/react-ui";
import {useMemo} from "react";
import moment from "moment";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCalendar} from "@fortawesome/free-regular-svg-icons";
import {CirclesIcon} from "../icons/CirclesIcon";
import {getCompletedExercisesQuantity, getTotalExercisesQuantity} from "../../training.utils";
import {getExerciseGroupsNames} from "../../../exercises/exercise.utils";

const Container = styled.div`

`

const StyledCirclesIcon = styled(CirclesIcon)`
    width: 14px;
    height: 14px;
`

const StyledCard = styled(Card)`
    width: 100%;
    box-sizing: border-box;
    box-shadow: none;
`

export interface DayCardHeaderProps {
    className?: string;
    day: TrainingDay;
    number: number;
}

const ExercisesCountText = styled(Text)`
    display: flex;
    align-items: center;
    gap: ${props => props.theme.spacing.xxs}px;
    
    svg {
        margin-bottom: 2px;
    }
`

const StyledBadge = styled(Badge)`
    p {
        font-weight: ${props => props.theme.font.weight.bold};
    }

    border-radius: 4px;
    border: none;
`

const StyledFontAwesomeIcon = styled(FontAwesomeIcon)`
    color: ${props => props.theme.colors.typographic.fade};
`

export const TrainingDayCardHeader = ({
                                          day,
                                          number,
                                          className = ''
                                      }: DayCardHeaderProps) => {

    const completedExercisesCount = getCompletedExercisesQuantity([day]);
    const totalExercisesCount = getTotalExercisesQuantity([day]);
    const exerciseGroups = getExerciseGroupsNames(day);

    const completed = completedExercisesCount === totalExercisesCount;

    const statusBadgeProps = {
        completed: {
            color: 'success.light',
            textColor: 'success.darkest',
            children: 'Completado'
        },
        uncompleted: {
            color: 'warn.light',
            textColor: 'warn.darkest',
            children: 'Incompleto'
        }
    }

    const currentStatusBadgeProps = completed ? statusBadgeProps.completed : statusBadgeProps.uncompleted;

    const dateTexts = useMemo(() => {
        if (!day.date) {
            return null;
        }
        const momentDate = moment(day.date);
        return {
            weekDay: momentDate.format('dddd'),
            month: momentDate.format('MMM'),
            day: momentDate.format('D')
        }
    }, [day.date]);

    return (
        <StyledCard>
            <FlexContainer justify={'space-between'}>
                <FlexContainer direction={'column'} gap={'xxs'}>
                    <FlexContainer gap={'xxs'}>
                        <StyledBadge color={'primary.light'} textColor={'primary.dark'}
                                     border={'transparent'}>Día {number}</StyledBadge>
                        <StyledBadge color={currentStatusBadgeProps.color}
                                     textColor={currentStatusBadgeProps.textColor}
                                     border={'transparent'}>{currentStatusBadgeProps.children}</StyledBadge>
                    </FlexContainer>
                    <Text size={'lg'} weight={'bold'}>{exerciseGroups}</Text>
                    <ExercisesCountText size={'xs'} color={'fade'}><StyledCirclesIcon /> <span>{totalExercisesCount} ejercicios</span></ExercisesCountText>
                </FlexContainer>
                {dateTexts && <FlexContainer direction={'column'} gap={'xxs'} align={'flex-end'}>
                    <FlexContainer gap={'xxs'}>
                        <StyledFontAwesomeIcon icon={faCalendar}/>
                        <Text size={'xs'} color={'fade'}>{dateTexts.weekDay}</Text>
                    </FlexContainer>
                    <Text size={'md'} weight={'semiBold'}>{dateTexts.day} de {dateTexts.month}</Text>
                </FlexContainer>}
            </FlexContainer>
        </StyledCard>
    )
}

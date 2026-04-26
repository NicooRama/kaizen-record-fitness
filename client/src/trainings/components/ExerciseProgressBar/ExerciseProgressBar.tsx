import {FlexContainer, ProgressBar, Text} from "@consus/react-ui";

export interface ExerciseProgressBarProps {
    completedPercentage: number;
    completedSetsCount: number;
    totalSetsCount: number;
}

export const ExerciseProgressBar = ({completedPercentage, completedSetsCount, totalSetsCount}: ExerciseProgressBarProps) => {
    return (
        <FlexContainer direction={'column'} gap={'xxs'}>
            <ProgressBar color={'primary.normal'} completed={completedPercentage}/>
            <Text size={'xs'} color={'fade'}>
                {completedSetsCount} / {totalSetsCount} sets
            </Text>
        </FlexContainer>
    );
};

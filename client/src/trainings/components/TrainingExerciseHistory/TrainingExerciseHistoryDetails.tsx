/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {PerformedSet, TrainingExerciseRecord} from "../../training.interface";
import {PerformedSets} from "../TracingTraining/PerformedSets";
import {Sets} from "../../../routines/components/Sets";
import {Card, mobileMediaQuery, Text} from '@consus/react-ui-v2';
import {
    arePerformedSetsEmpty,
    exerciseRecordsToPerformedSets,
    getPerformedSetMaxValue,
    getPerformedSetMaxValueTitle,
    getPerformedSetMaxWeight
} from "../../training.utils";
import {PerformedSetCard} from "../TracingTraining/PerformedSetCard";

const Container = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

const HistoryRecord = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

const DateAndSetsContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: row;
`

const StyledCard = styled(Card)`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.sm}px;
  flex-direction: column;
`

const Record = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  align-items: baseline;
  flex-direction: row;
  
  ${mobileMediaQuery} {
    flex-wrap: wrap;  
  }
`

const RecordTitle = styled(Text)`
  flex-shrink: 0;
`

const StyledPerformedSetCard = styled(PerformedSetCard)`
  width: fill-available;
`

const RecordsCard = styled(Card)`
  display: grid;
  grid-template-columns: auto 1fr;
  grid-row-gap: ${({theme}: any) => theme.spacing.xs}px;
  grid-column-gap: ${({theme}: any) => theme.spacing.sm}px;
  align-items: baseline;
  
  ${mobileMediaQuery} {
    grid-template-columns: 1fr;
  }
`

interface Props {
    exercises: TrainingExerciseRecord[]
}

export const TrainingExerciseHistoryDetails = ({exercises}: Props) => {
    const performedSets: PerformedSet[] = exerciseRecordsToPerformedSets(exercises);

    const maxWeightPerformedSet: PerformedSet | undefined = getPerformedSetMaxWeight(performedSets);
    const maxValuePerformedSet: PerformedSet | undefined = getPerformedSetMaxValue(performedSets);

    return (<Container>
        <StyledCard>
            <Text size={'sm'} weight={'semiBold'}>Series realizadas historicamente</Text>
            {
                exercises.filter(exercise => !arePerformedSetsEmpty(exercise.performedSets)).map((exercise, i) => {
                    const date = exercise.updatedAt && new Date(exercise.updatedAt);
                    return (
                        <HistoryRecord>
                            <DateAndSetsContainer>
                                {date && <>
                                    <Text size={'sm'}>{new Date().toLocaleDateString()}</Text>
                                    -
                                </>}
                                <Sets size={'sm'} sets={exercise.sets}/>
                            </DateAndSetsContainer>
                            <PerformedSets sets={exercise.performedSets} key={`performedSet${i}`}/>
                        </HistoryRecord>
                    )
                })
            }
        </StyledCard>
        <RecordsCard>
            {maxWeightPerformedSet &&
                <>
                    <RecordTitle size={'lg'} weight={'semiBold'}>Máximo peso histórico</RecordTitle>
                    <StyledPerformedSetCard highlightWeight performedSet={maxWeightPerformedSet}/>
                </>
            }
            {maxValuePerformedSet &&
                <>
                    <RecordTitle size={'lg'}
                                 weight={'semiBold'}>{getPerformedSetMaxValueTitle(maxValuePerformedSet)}</RecordTitle>
                    <StyledPerformedSetCard highlightValue performedSet={maxValuePerformedSet}/>
                </>}
        </RecordsCard>
    </Container>)
};

/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {
    ExerciseDetailsPageContainer
} from "../../../exercises/components/ExerciseDetailsPage/ExerciseDetailsPageContainer";
import {
    ExerciseDetailsPageHeaderContainer
} from "../../../exercises/components/ExerciseDetailsPage/ExerciseDetailsPageHeaderContainer";
import {SkeletonButton, SkeletonLabel, SkeletonSquare, VerticalDivider} from "@consus/react-ui-v2";
import {ExerciseDetailsPageContent} from "../../../exercises/components/ExerciseDetailsPage/ExerciseDetailsPageContent";
import {
    ExerciseDetailsPageInformation
} from "../../../exercises/components/ExerciseDetailsPage/ExerciseDetailsPageInformation";

const SkeletonName = styled(SkeletonLabel)`
  width: 300px;
  margin-left: 0 !important;
`

interface Props {
}

export const TrainingExerciseHistoryPageSkeleton = ({}: Props) => {
    return (<ExerciseDetailsPageContainer>
        <ExerciseDetailsPageHeaderContainer>
            <SkeletonName/>
        </ExerciseDetailsPageHeaderContainer>
        <ExerciseDetailsPageContent>
            <ExerciseDetailsPageInformation>
                <SkeletonSquare height={'500px'}/>
            </ExerciseDetailsPageInformation>
            <VerticalDivider/>
            <ExerciseDetailsPageInformation>
                <SkeletonButton width={'100%'} height={'44px'}/>
                <SkeletonSquare height={'330px'} />
                <SkeletonSquare height={'115px'} />
            </ExerciseDetailsPageInformation>
        </ExerciseDetailsPageContent>
    </ExerciseDetailsPageContainer>)
};

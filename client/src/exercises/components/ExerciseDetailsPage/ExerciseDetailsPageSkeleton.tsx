import {ExerciseDetailsPageHeaderContainer} from "./ExerciseDetailsPageHeaderContainer";
import {
    Divider,
    SkeletonButton,
    SkeletonCircleImage,
    SkeletonLabel,
    SkeletonSquare,
    VerticalDivider
} from "@consus/react-ui-v2";
import {ExerciseDetailsPageContent} from "./ExerciseDetailsPageContent";
import {ExerciseDetailsPageInformation} from "./ExerciseDetailsPageInformation";
import {ExerciseDataRowSkeleton} from "../ExerciseDataRowSkeleton";
import {ExerciseDetailsPageContainer} from "./ExerciseDetailsPageContainer";
import styled from "@emotion/styled";
import {ExerciseDetailsPageDescriptionRow} from "./ExerciseDetailsPageDescriptionRow";

const SkeletonName = styled(SkeletonLabel)`
  width: 300px;
  margin-left: 0 !important;
`

export const ExerciseDetailsPageSkeleton  = () => (
    <ExerciseDetailsPageContainer>
        <ExerciseDetailsPageHeaderContainer>
            <SkeletonName/>
            <div>
                <SkeletonCircleImage size={42}/>
                <SkeletonCircleImage size={42}/>
            </div>
        </ExerciseDetailsPageHeaderContainer>
        <ExerciseDetailsPageContent>
            <ExerciseDetailsPageInformation>
                <SkeletonSquare height={'500px'}/>
            </ExerciseDetailsPageInformation>
            <VerticalDivider/>
            <ExerciseDetailsPageInformation>
                <SkeletonButton width={'100%'} height={'44px'}/>
                <ExerciseDetailsPageDescriptionRow>
                    <SkeletonLabel/>
                    <SkeletonName/>
                </ExerciseDetailsPageDescriptionRow>
                <Divider/>
                <ExerciseDataRowSkeleton>
                    <SkeletonButton width={'80px'}/>
                </ExerciseDataRowSkeleton>
                <Divider/>
                <ExerciseDataRowSkeleton>
                    <SkeletonButton width={'80px'}/>
                </ExerciseDataRowSkeleton>
                <Divider/>
                <ExerciseDataRowSkeleton>
                    <SkeletonButton width={'80px'}/>
                </ExerciseDataRowSkeleton>
                <Divider/>
                <ExerciseDataRowSkeleton>
                    <SkeletonButton width={'80px'}/>
                </ExerciseDataRowSkeleton>
                <Divider/>
                <ExerciseDataRowSkeleton>
                    <SkeletonButton width={'80px'}/>
                </ExerciseDataRowSkeleton>
                <Divider/>
                <ExerciseDataRowSkeleton>
                    <SkeletonButton width={'80px'}/>
                </ExerciseDataRowSkeleton>
            </ExerciseDetailsPageInformation>
        </ExerciseDetailsPageContent>
    </ExerciseDetailsPageContainer>
)

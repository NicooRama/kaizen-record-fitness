
import {TracingTrainingPageContent} from "./TracingTrainingPageContent";
import {Container, SkeletonButton, SkeletonSquare, SkeletonText} from "@consus/react-ui";
import {WeekTitleSkeleton} from "../WeekTitleSkeleton";

export const TracingTrainingPageSkeleton = () => {
    return (<Container>
        <TracingTrainingPageContent>
            <SkeletonText />
            <SkeletonSquare height={'69px'} />
            <SkeletonButton />
            <WeekTitleSkeleton />
            <WeekTitleSkeleton />
            <WeekTitleSkeleton />
            <WeekTitleSkeleton />
        </TracingTrainingPageContent>
    </Container>)
};

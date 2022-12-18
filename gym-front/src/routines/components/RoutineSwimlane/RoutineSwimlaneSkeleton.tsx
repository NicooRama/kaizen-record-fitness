/** @jsxImportSource @emotion/react */
import { SkeletonCard } from '@consus/react-ui-v2';
import {RoutineSwimlaneContainer} from "./RoutineSwimlaneContainer";

export const RoutineSwimlaneSkeleton = () => {
    return (<RoutineSwimlaneContainer>
        {
            Array.from(Array(3).keys()).map((index: number) => <SkeletonCard />)
        }
    </RoutineSwimlaneContainer>)
};

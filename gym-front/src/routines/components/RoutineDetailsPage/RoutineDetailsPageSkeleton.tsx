/** @jsxImportSource @emotion/react */
import {
    Container,
    Divider,
    SkeletonButton,
    SkeletonCircleImage,
    SkeletonSquare,
    SkeletonText
} from '@consus/react-ui-v2';
import {RoutineDetailsContent} from "./RoutineDetailsContent";
import {RoutineDetailsHeader} from "./RoutineDetailsHeader";
import {RoutineDetailsTags} from "./RoutineDetailsTags";

interface Props {
}

export const RoutineDetailsPageSkeleton = ({}: Props) => {
    return (<Container>
        <RoutineDetailsContent>
            <RoutineDetailsHeader>
                <div>
                    <SkeletonText width={'150px'} />
                    <RoutineDetailsTags>
                        <SkeletonButton width={'200px'} height={'20px'} />
                        <SkeletonButton width={'100px'} height={'20px'}/>
                    </RoutineDetailsTags>
                </div>
                <a>
                    <SkeletonCircleImage size={42}/>
                </a>
            </RoutineDetailsHeader>
            <Divider />
            <SkeletonSquare height={'120px'} />
            <SkeletonSquare height={'500px'} />
        </RoutineDetailsContent>
    </Container>)
};

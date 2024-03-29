
import {mobileMediaQuery, SkeletonCard} from '@consus/react-ui';
import styled from 'styled-components';
import {RoutineSwimlaneContainer} from "./RoutineSwimlaneContainer";

const StyledSkeletonCard = styled(SkeletonCard)`
  min-width: 490px;
  
  ${mobileMediaQuery} {
    min-width: fill-available;
  }
`

export const RoutineSwimlaneSkeleton = () => {
    return (<RoutineSwimlaneContainer>
        {
            Array.from(Array(3).keys()).map((index: number) => <StyledSkeletonCard height={'fill-available'} />)
        }
    </RoutineSwimlaneContainer>)
};

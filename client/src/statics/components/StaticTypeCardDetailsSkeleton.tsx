
import {SkeletonSquareCard} from "@consus/react-ui";
import styled from "styled-components";
import {entityDetailStyles} from "../../shared/components/apiList.layout";

const StyledSkeletonSquareCard = styled(SkeletonSquareCard)`
  ${entityDetailStyles};
`

export const StaticTypeCardDetailsSkeleton = () => {
    return (<StyledSkeletonSquareCard height={'auto'}>
    </StyledSkeletonSquareCard>)
};

/** @jsxImportSource @emotion/react */
import {SkeletonSquareCard} from "@consus/react-ui-v2";
import styled from "@emotion/styled";
import {entityDetailStyles} from "../../shared/components/apiList.layout";

const StyledSkeletonSquareCard = styled(SkeletonSquareCard)`
  ${entityDetailStyles};
`

export const StaticTypeCardDetailsSkeleton = () => {
    return (<StyledSkeletonSquareCard height={'auto'}>
    </StyledSkeletonSquareCard>)
};

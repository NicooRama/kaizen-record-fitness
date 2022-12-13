/** @jsxImportSource @emotion/react */
import {SkeletonButton, SkeletonLabel} from '@consus/react-ui-v2';
import styled from '@emotion/styled';
import {NavigationButtonsContainer} from "./NavigationButtonsContainer";

const StyledSkeletonLabel = styled(SkeletonLabel)`
  margin: 0 auto;
`

export const NavigationPanelSkeleton = () => {
    return (<NavigationButtonsContainer>
        <SkeletonButton />
        <StyledSkeletonLabel />
        <SkeletonButton />
    </NavigationButtonsContainer>)
};

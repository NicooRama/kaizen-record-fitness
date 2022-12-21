/** @jsxImportSource @emotion/react */
import {SkeletonButton, SkeletonText} from '@consus/react-ui-v2';
import styled from '@emotion/styled';
import {NavigationButtonsContainer} from "./NavigationButtonsContainer";

const StyledSkeletonText = styled(SkeletonText)`
  margin: 0 auto;
  width: 100px;
`

const ButtonNextSkeleton = styled(SkeletonButton)`
    margin-left: auto;
`

export const NavigationPanelSkeleton = () => {
    return (<NavigationButtonsContainer>
        <SkeletonButton width={'100px'} />
        <StyledSkeletonText />
        <ButtonNextSkeleton width={'100px'} />
    </NavigationButtonsContainer>)
};

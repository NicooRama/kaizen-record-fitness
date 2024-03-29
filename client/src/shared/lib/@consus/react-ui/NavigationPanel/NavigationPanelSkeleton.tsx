
import {SkeletonButton, SkeletonText} from '@consus/react-ui';
import styled from 'styled-components';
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

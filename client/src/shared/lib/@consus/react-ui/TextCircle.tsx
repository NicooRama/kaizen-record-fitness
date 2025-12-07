import styled from "styled-components";
import {Text} from '@consus/react-ui';

export const TextCircle = styled(Text)`
    border-radius: 100%;
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: ${({ theme }: any) => theme.colors.primary.lightest};
    color: ${({ theme }: any) => theme.colors.primary.darkest};
    flex-shrink: 0;
`

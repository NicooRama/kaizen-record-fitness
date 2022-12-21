import styled from "@emotion/styled";
import {mobileMediaQuery} from "@consus/react-ui-v2";

export const NavigationButtonsContainer = styled.div`
  display: grid;
  grid-template-columns: 200px auto 200px;
  align-items: center;

  ${mobileMediaQuery} {
    grid-template-columns: 1fr;
    grid-gap: ${({theme}: any) => theme.spacing.xs}px;
  }
`

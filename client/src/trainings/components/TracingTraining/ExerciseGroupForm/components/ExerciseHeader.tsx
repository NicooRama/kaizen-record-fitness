import styled from "@emotion/styled";
import {mobileMediaQuery} from "@consus/react-ui-v2";

export const ExerciseHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${({theme}: any) => theme.spacing.xs}px;

  a {
    text-decoration: none;
  }

  & button {
    margin-left: auto;
  }

  ${mobileMediaQuery} {
    flex-direction: column;
    align-items: flex-start;
    & button {
      margin-left: 0;
    }
  }
`

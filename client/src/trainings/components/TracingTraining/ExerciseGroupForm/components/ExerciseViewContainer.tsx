import styled from "styled-components";
import {mobileMediaQuery} from "@consus/react-ui";

export const ExerciseViewContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;

  & > button {
    margin-left: auto;

    ${mobileMediaQuery} {
      margin-left: 0;
    }
  }
`

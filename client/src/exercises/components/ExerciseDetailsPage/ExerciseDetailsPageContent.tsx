import styled from "styled-components";
import {mobileMediaQuery} from "@consus/react-ui";

export const ExerciseDetailsPageContent = styled.div`
  display: grid;
  grid-template-columns: minmax(350px, 1fr) auto 1fr;
  gap: ${({theme}: any) => theme.spacing.md}px;

  ${mobileMediaQuery} {
    grid-template-columns: 1fr;
  }
`

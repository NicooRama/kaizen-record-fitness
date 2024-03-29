import styled from "styled-components";
import {Container} from "@consus/react-ui";

export const ExerciseDetailsPageContainer = styled(Container)`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.md}px;
  flex-direction: column;
`

import styled from "@emotion/styled";
import {Container} from "@consus/react-ui-v2";

export const ExerciseDetailsPageContainer = styled(Container)`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.md}px;
  flex-direction: column;
`

import styled from "@emotion/styled";
import {Tag} from "@consus/react-ui-v2";

export const ExerciseSecondaryTag = styled(Tag)`
  display: flex;
  width: fit-content;
  background-color: transparent;
  border: ${({theme}: any) => theme.border};
  border-color: ${({theme}: any) => theme.colors.primary.normal};
  color: ${({theme}: any) => theme.colors.primary.normal};
  font-weight: ${({theme}: any) => theme.font.weight.semiBold};
`

import styled from "@emotion/styled";
import {Tag} from "@consus/react-ui-v2";

export const MainMuscleTag = styled(Tag)`
  display: flex;
  align-items: center;
  width: fit-content;
  color: ${({theme}: any) => theme.colors.primary.darken};
  font-weight: ${({theme}: any) => theme.font.weight.semiBold};
  
`

MainMuscleTag.defaultProps = {color: 'primary.lightest'}

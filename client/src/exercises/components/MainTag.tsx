import styled from "styled-components";
import {Tag} from "@consus/react-ui";

export const MainTag = styled(Tag)`
  display: flex;
  align-items: center;
  width: fit-content;
  color: ${({theme}: any) => theme.colors.primary.darken};
  font-weight: ${({theme}: any) => theme.font.weight.semiBold};
  
`

MainTag.defaultProps = {color: 'primary.lightest'}

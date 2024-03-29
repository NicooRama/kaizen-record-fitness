import styled from "styled-components";
import {Divider} from "@consus/react-ui";

export const PrincipalDivider = styled(Divider)`
  width: calc(100% + ${({theme}: any) => theme.spacing.md * 2}px);
  margin-left: -${({theme}: any) => theme.spacing.md}px;
`

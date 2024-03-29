
import styled from 'styled-components';
import {swiperScrollBar} from "@consus/react-ui";

export const RoutineSwimlaneContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: ${({theme}: any) => theme.spacing.md}px;
  padding-bottom: ${({theme}: any) => theme.spacing.xxs}px;
  ${({theme}: any) => swiperScrollBar(theme)};
  flex-wrap: nowrap;
  height: 600px;
`

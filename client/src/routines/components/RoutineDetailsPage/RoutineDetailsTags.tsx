import styled from "styled-components";

export const RoutineDetailsTags = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-wrap: wrap;

  button, div {
    padding: ${({theme}: any) => theme.spacing.xxs}px;
  }
`

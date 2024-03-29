import styled from "styled-components";

export const ExerciseDetailsPageHeaderContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.sm}px;
  align-items: center;

  & > div {
    display: flex;
    gap: ${({theme}: any) => theme.spacing.xs}px;
    margin-left: auto;
  }
`

import styled from "styled-components";

export const ExerciseControlHeader = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: row;

  & > div:nth-child(2) {
    margin-left: auto;
  }
`

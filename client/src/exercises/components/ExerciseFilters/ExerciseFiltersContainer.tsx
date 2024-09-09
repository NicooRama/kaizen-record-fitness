import styled from "styled-components";

export const ExerciseFiltersContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({theme}: any) => theme.spacing.md}px;
  height: fit-content;
`

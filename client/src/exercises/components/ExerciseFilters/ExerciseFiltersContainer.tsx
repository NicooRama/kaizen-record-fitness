import styled from "styled-components";

export const ExerciseFiltersContainer = styled.div`
  display: grid;
  grid-template-rows: min-content;
  grid-gap: ${({theme}: any) => theme.spacing.md}px;
  height: fit-content;
`

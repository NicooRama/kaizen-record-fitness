import styled from "styled-components";

export const ExerciseMediaContainer = styled.div`
  padding: ${({theme}: any) => theme.spacing.xxs}px;
  border: ${({theme}: any) => theme.border};
  border-radius: ${({theme}: any) => theme.borderRadius}px;
  place-items: center;
  display: flex;
  justify-content: center;
`

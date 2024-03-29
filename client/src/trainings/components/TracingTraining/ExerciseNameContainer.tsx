import styled from "styled-components";

export const ExerciseNameContainer = styled.div`
    display: flex;
  align-items: center;
  gap: ${({theme}: any) => theme.spacing.xxs}px;
  
  a {
    text-decoration: none;
    &:hover {
      text-decoration: underline;
      text-decoration-color: ${({theme}: any) => theme.colors.primary.normal};
    }
  }
`

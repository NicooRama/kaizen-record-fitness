import styled from "@emotion/styled";

export const ExerciseDetailsPageDescriptionRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;

  p {
    flex-shrink: 0;
  }


  & > div > p {
    margin: 0;
  }
`

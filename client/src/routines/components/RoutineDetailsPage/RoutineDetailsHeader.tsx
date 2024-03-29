import styled from "styled-components";

export const RoutineDetailsHeader = styled.div`
  display: flex;
  grid-template-columns: 1fr auto;
  grid-gap: ${({theme}: any) => theme.spacing.sm}px;
  align-items: center;
  
  & > div {
    display: flex;
    gap: ${({theme}: any) => theme.spacing.sm}px;
    flex-direction: column;
  }
  
  & > a {
    margin-left: auto;
    height: fit-content;
  }
`

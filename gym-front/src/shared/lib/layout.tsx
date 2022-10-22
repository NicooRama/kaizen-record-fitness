import styled from "@emotion/styled";

/** @jsxImportSource @emotion/react */

export const Grid = ({
                         columns = '1fr',
                         gap = 'sm',
                         items = 'initial',
                     } = {}) => styled.div`
  display: grid;
  grid-template-columns: ${columns};
  grid-gap: ${({theme}: any) => theme.spacing[gap]}px;
  align-items: ${items};
`

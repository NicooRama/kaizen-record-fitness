/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import styled from '@emotion/styled';

const listCss = (theme: any) => css`
  margin: 0;
  padding-left: ${theme.spacing.lg}px;
`

const Ol = styled.ol`
  ${({theme}: any) => listCss(theme)}
`

const Ul = styled.ul`
  ${({theme}: any) => listCss(theme)}
`

interface Props {
    items: any[];
    type?: 'ordered' | 'unordered'
}

export const SimpleList = ({items, type = 'ordered'}: Props) => {
    const Content = () => (
        <>
            {
                items.map((item, key) => <li key={`${item}key`}>{item}</li>)
            }
        </>
    )

    return (
        type === 'ordered' ? <Ol><Content /></Ol> : <Ul><Content /></Ul>
    )
};

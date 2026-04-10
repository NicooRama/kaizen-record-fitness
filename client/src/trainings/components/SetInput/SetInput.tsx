import styled, {css} from "styled-components";

export const SetInput = styled.input<{ hasValue?: boolean }>`
    width: 100%;
    padding: ${({theme}: any) => theme.spacing.xxs}px ${({theme}: any) => theme.spacing.xs}px;
    border-radius: ${({theme}: any) => theme.inputs.borderRadius}px;
    border: ${({theme}: any) => theme.border};
    color: ${({theme}: any) => theme.colors.typographic.solid};
    text-align: center;
    font-size: ${({theme}: any) => theme.font.size.sm}px;
    box-sizing: border-box;
    outline: none;
    transition: border-color 0.2s ease;
    position: inherit;

    &:focus {
        border-color: ${({theme}: any) => theme.colors.primary.normal};
        z-index: 1;
    }

    ${({theme, hasValue}: any) => hasValue && css`
        background-color: ${theme.colors.primary.lightest};
        border-color: ${theme.colors.primary.dark};
        color: ${theme.colors.primary.dark};
        font-weight: ${theme.font.weight.semiBold};
    `}
    &::-webkit-inner-spin-button,
    &::-webkit-outer-spin-button {
        -webkit-appearance: none;
        margin: 0;
    }

    -moz-appearance: textfield;
`;

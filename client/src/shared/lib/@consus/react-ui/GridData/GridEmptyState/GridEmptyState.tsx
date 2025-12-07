import {Button, Text} from "@consus/react-ui";
import styled from "styled-components";

const EmptyState = styled.div`
    display: flex;
    flex-direction: column;
    gap: ${({theme}: any) => theme.spacing.sm}px;
    place-items: center;
    place-content: center;
    min-height: 250px;
`

export interface GridEmptyStateProps {
    title: string;
    buttonText?: string;
    cleanFilters: () => void;
}

export const GridEmptyState = ({
                                   title,
                                   buttonText = 'Limpiar filtros',
                                   cleanFilters
                               }: GridEmptyStateProps) => {
    return (
        <EmptyState>
            <Text size={'md'} weight={'semiBold'} color={'fade'}>
                {title}
            </Text>
            <Button variant={'secondary'} onClick={cleanFilters}>{buttonText}</Button>
        </EmptyState>
    )
}

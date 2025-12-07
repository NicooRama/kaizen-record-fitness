import {FlexContainer, mobileMediaQuery, Text} from "@consus/react-ui";
import styled from "styled-components";
import {SortOption, SortSelect} from "../SortSelect/SortSelect";

const Container = styled(FlexContainer)`
    justify-content: space-between;
    align-items: center;
    width: 100%;
`

export interface GridHeaderProps {
    className?: string;
    leftContent?: React.ReactNode;
    rightContent?: React.ReactNode;
    items: any[];
    itemsText: string;
    sortOptions: SortOption[];
    defaultSortOption: string;
}

export const GridHeader = ({
                               className = '',
                               leftContent,
                               rightContent,
                               items,
                               itemsText,
                               sortOptions,
                               defaultSortOption
                           }: GridHeaderProps) => {
    return (
        <Container className={className}>
            {
                leftContent || <Text size='sm' tag='span'><Text weight='semiBold'
                                                                tag='span'>{items?.length || 0}</Text>{' '}{itemsText}
                </Text>
            }
            {rightContent || <SortSelect
                className={className}
                options={sortOptions}
                defaultOption={defaultSortOption}
                text="Ordenar por"
            />}
        </Container>
    )
}

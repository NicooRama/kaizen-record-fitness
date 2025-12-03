import { useSelectedSort } from "../training.hooks";
import { useHistory } from "react-router-dom";
import { useQueryParams } from "../../core/router.hooks";
import { queryParamsObjectToString } from "../../core/router.utils";
import { scrollToTop } from "../../shared/lib/@consus/react-ui";
import { Text, FlexContainer } from "@consus/react-ui";
import { fontAwesomeToIcon, Icon, Select, mobileMediaQuery } from "@consus/react-ui";
import { faSort, faSortAlphaDown, faSortAlphaUp, faSortAmountDown, faSortAmountUp, faClock, faCalendarAlt } from "@fortawesome/free-solid-svg-icons";
import { useState, useRef, useEffect } from "react";
import styled from "styled-components";

const StyledText = styled(Text)`
    flex-shrink: 0;

    ${mobileMediaQuery} {
        display: none;
    }
`

interface SortOption {
    value: string;
    label: string;
    icon: any;
}

const sortOptions = [
    { value: '-updatedAt', label: 'Última actualización (reciente primero)', icon: faClock },
    { value: 'updatedAt', label: 'Última actualización (antiguo primero)', icon: faClock },
    { value: 'name', label: 'Nombre (A-Z)', icon: faSortAlphaDown },
    { value: '-name', label: 'Nombre (Z-A)', icon: faSortAlphaUp },
    { value: 'startDate', label: 'Fecha de inicio (antiguo primero)', icon: faCalendarAlt },
    { value: '-startDate', label: 'Fecha de inicio (reciente primero)', icon: faCalendarAlt },
    { value: 'routine.name', label: 'Nombre de rutina (A-Z)', icon: faSortAmountDown },
    { value: '-routine.name', label: 'Nombre de rutina (Z-A)', icon: faSortAmountUp },
];

export interface TrainingSortSelectorProps {
    className?: string;
}

export const TrainingSortSelector = ({ className }: TrainingSortSelectorProps) => {
    const selectedSort = useSelectedSort() as string;
    const queryParams = useQueryParams();
    const history = useHistory();


    const currentOption = sortOptions.find(option => option.value === selectedSort) || sortOptions[0];

    const handleSortChange = (item: SortOption) => {
        const updatedQueryParams = { ...queryParams };

        if (item.value === '-updatedAt') {
            delete updatedQueryParams.sort;
        } else {
            updatedQueryParams.sort = item.value;
        }

        history.push({
            search: queryParamsObjectToString(updatedQueryParams)
        });
        scrollToTop();
    };


    return (
        <FlexContainer gap='xs' align='center'>
            <StyledText size='sm'>Ordenar por</StyledText>
            <Select items={sortOptions} render={"label"} onChange={handleSortChange} selected={currentOption} className={className} />
        </FlexContainer>
    )
};

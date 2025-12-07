import {
    FlexContainer,
    mobileMediaQuery,
    queryParamsObjectToString,
    scrollToTop,
    Select,
    Text,
    useQueryParams
} from "@consus/react-ui";
import styled from "styled-components";
import {useSelectedSort} from "../../../../../../trainings/training.hooks";
import {useHistory} from "react-router-dom";

const StyledText = styled(Text)`
    flex-shrink: 0;

    ${mobileMediaQuery} {
        display: none;
    }
`

const StyledSelect = styled(Select)`
    min-width: 320px;

    ${mobileMediaQuery} {
        max-width: 150px;
    }
`

export interface SortOption {
    value: string;
    label: string;
    icon: any;
}


export interface TrainingSortSelectorProps {
    defaultOption: string
    className?: string;
    selectClassName?: string;
    options: SortOption[],
    text?: string
}

export const SortSelect = ({
                               className,
                               selectClassName,
                               options,
                               defaultOption,
                               text = 'Ordenar por'
                           }: TrainingSortSelectorProps) => {
    const selectedSort = useSelectedSort() as string;
    const queryParams = useQueryParams();
    const history = useHistory();

    console.log('defaultOption', defaultOption);

    const currentOption = options.find(option => option.value === selectedSort) || options.find(option => option.value === defaultOption);

    const handleSortChange = (item: SortOption) => {
        const updatedQueryParams = {...queryParams};

        if (item.value === defaultOption) {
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
        <FlexContainer gap='xs' align='center' className={className}>
            <StyledText size='sm'>{text}</StyledText>
            <StyledSelect items={options} render={"label"} onChange={handleSortChange} selected={currentOption}
                          className={selectClassName}
            />
        </FlexContainer>
    )
};

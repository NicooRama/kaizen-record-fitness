import {useQueryParamValue} from "@consus/react-ui";

export const useSearchedName = ({key} = {key: 'name'}) => {
    return (useQueryParamValue(key) as string)?.replace('contains:', '') || '';
}

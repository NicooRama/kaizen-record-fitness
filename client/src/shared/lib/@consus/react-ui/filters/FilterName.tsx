import {useEffect, useState} from "react";
import {useHistory} from "react-router-dom";
import {Input, queryParamsObjectToString, scrollToTop, useDebounce, useQueryParams} from "@consus/react-ui";
import {useSearchedName} from "../hooks/useSearchedName";

export interface FilterNameProps {
    queryKey?: string;
    placeholder?: string;
}

export const FilterName = ({
                               queryKey = 'name',
                               placeholder = 'Buscar por nombre...',
                               ...props
                           }: FilterNameProps) => {
    const initialName = useSearchedName({key: queryKey}) as string;
    const [name, setName] = useState(initialName as string);
    const [debounceName] = useDebounce<string>(name, 300)
    const queryParams = useQueryParams();
    const history = useHistory();

    useEffect(() => {
        if (!initialName) {
            setName(initialName);
        }
    }, [initialName])

    useEffect(() => {
        const updatedQueryParams = {...queryParams};
        if (updatedQueryParams[queryKey] !== debounceName &&
            debounceName === name && debounceName) {
            updatedQueryParams[queryKey] = `contains:${debounceName}`;
        } else {
            delete updatedQueryParams[queryKey];
        }
        history.push({
            search: queryParamsObjectToString(updatedQueryParams)
        });
        scrollToTop();
    }, [debounceName])


    return (
        <Input value={name} onTextChange={setName} placeholder={placeholder} {...props}/>
    )
};

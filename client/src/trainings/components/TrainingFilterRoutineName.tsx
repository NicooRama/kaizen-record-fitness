import {useSearchedRoutineName} from "../training.hooks";
import {useEffect, useState} from "react";
import {scrollToTop, useDebounce} from "../../shared/lib/@consus/react-ui";
import {Text} from "@consus/react-ui";
import {queryParamsObjectToString} from "../../core/router.utils";
import {useHistory} from "react-router-dom";
import {useQueryParams} from "../../core/router.hooks";
import {Input} from "@consus/react-ui";

export const TrainingFilterRoutineName = () => {
    const initialName = useSearchedRoutineName() as string;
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
        const key = 'routineName'
        const updatedQueryParams = {...queryParams};
        if (updatedQueryParams[key] !== debounceName &&
            debounceName === name && debounceName) {
            updatedQueryParams[key] = `contains:${debounceName}`;
        } else {
            delete updatedQueryParams[key];
        }
        history.push({
            search: queryParamsObjectToString(updatedQueryParams)
        });
        scrollToTop();
    }, [debounceName])


    return (
        <div>
            <Input value={name} onTextChange={setName} placeholder={'Buscar por rutina...'}/>
        </div>
    )
};

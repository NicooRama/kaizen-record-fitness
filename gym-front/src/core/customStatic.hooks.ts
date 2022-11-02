import {Static} from "../statics/static.interfaces";
import {useEffect, useState} from "react";
import {useQueryParamArrayValue} from "./router.hooks";

export const useSelectedStatics = (key: string, statics: Static[], separator = ',') => {
    const [selectedStatics, setSelectedStatics] = useState<Static[]>([]);
    const staticNames = useQueryParamArrayValue(key, separator);

    useEffect(() => {
        const updatedStatics = statics.filter((staticc: Static) => staticNames.some((staticName) => staticc.name === staticName));
        setSelectedStatics(updatedStatics);
    }, [statics]);

    return selectedStatics;
}

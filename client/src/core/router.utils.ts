import {ObjectUtils} from "@consus/js-utils";

export const queryParamsObjectToString = (queryParams: any) => {
    if(ObjectUtils.isObjectEmpty(queryParams)) {
        return ''
    }

    const queryParamsString = Object.keys(queryParams).map((key) => `${key}=${queryParams[key]}`).join('&');

    return `?${queryParamsString}`
}

import {StaticType} from "./staticType.interface";

export interface Static{
    _id?: string,
    name: string,
    type?: StaticType,
    description?: string,
    order?: number,
}

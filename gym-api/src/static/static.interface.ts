import {StaticType} from "./staticType.interface";
import {Feature} from "../information/information.interface";

export interface Static{
    _id: string,
    name: string,
    type?: StaticType,
    description?: string,
    features?: Feature[],
    order?: number,
}

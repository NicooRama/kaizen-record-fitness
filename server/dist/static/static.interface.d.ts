import { StaticType } from "./staticType.interface";
export interface Feature {
    title: string;
    details: string;
}
export interface Static {
    _id: string;
    name: string;
    type?: StaticType;
    description?: string;
    features?: Feature[];
    order?: number;
}

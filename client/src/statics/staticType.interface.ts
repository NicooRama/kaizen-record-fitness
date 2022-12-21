import {Static} from "./static.interfaces";

export interface StaticType {
    _id?: string,
    name: string,
    accessor: string,
    description: string,
    values?: Static[];
}

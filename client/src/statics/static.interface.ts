export interface StaticType {
    _id?: string;
    name: string;
    accessor: string;
    description?: string;
    values?: Static[];
}

/** Un valor configurable: un músculo, un equipo, una modalidad… */
export interface Static {
    _id?: string;
    name: string;
    type?: StaticType;
    description?: string;
    order?: number;
}

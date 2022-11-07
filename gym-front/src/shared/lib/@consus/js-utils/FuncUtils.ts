import {Static} from "../../../../statics/static.interfaces";

export const bySomeId = (values: any[]) => {
    return (value: any) => values.some(someValue => someValue._id === value._id);
}

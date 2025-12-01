import {Static} from "./static.interfaces";
import {StaticTypeAccessors} from "./static.enums";

export const toName = (staticc?: Static) => staticc?.name;
export const byName = (name?: string) => ((staticc: Static) => staticc.name===name)

export const byAccessor = (accessor: StaticTypeAccessors) => ((staticc: Static) => staticc.type?.accessor===accessor)

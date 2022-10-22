import {Document, model, Schema} from 'mongoose';
import {StaticType} from "./staticType.interface";

export const StaticTypeSchema: Schema = new Schema(
    {
        name: String,
        accessor: String,
        description: String,
        __v: {type: Number, select: false}
    }
);

export const StaticTypeModel = model<StaticType & Document>('StaticType', StaticTypeSchema, 'statictypes');
import {Document, model, Schema} from 'mongoose';
import {Static} from "./static.interface";
import {StaticTypeSchema} from "./staticType.model";

export const StaticSchema: Schema = new Schema(
    {
        name: String,
        type: StaticTypeSchema,
        description: String,
        order: Number,
    }, {timestamps: true}
);

export const StaticModel = model<Static & Document>('Static', StaticSchema, 'statics');

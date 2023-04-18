import {Document, model, Schema} from 'mongoose';
import {Running} from "./running.interface";

export const RunningSchema: Schema = new Schema(
    {
        userId: String,
        date: Date,
        duration: Number,
        distance: Number,
        rate: Number,
    }
);


export const RunningModel = model<Running & Document>('Running', RunningSchema, 'runnings');


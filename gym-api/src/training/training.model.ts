import {Document, model, Schema} from 'mongoose';
import {Training} from "./training.interface";

export const TrainingSchema: Schema = new Schema(
    {

    }
);


export const TrainingModel = model<Training & Document>('Training', TrainingSchema, 'trainings');


import {Document, model, Schema} from 'mongoose';
import {Exercise} from "./exercise.interface";

export const ExerciseSchema: Schema = new Schema(
    {

    }
);


export const ExerciseModel = model<Exercise & Document>('Exercise', ExerciseSchema, 'exercises');


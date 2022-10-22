import {Document, model, Schema} from 'mongoose';
import {Routine} from "./routine.interface";

export const RoutineSchema: Schema = new Schema(
    {

    }
);


export const RoutineModel = model<Routine & Document>('Routine', RoutineSchema, 'routines');


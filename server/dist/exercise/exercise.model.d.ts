import { Document, Schema } from 'mongoose';
import { Exercise } from "./exercise.interface";
export declare const ExerciseSchema: Schema;
export declare const ExerciseModel: import("mongoose").Model<Exercise & Document<any, any, any>, {}, {}>;

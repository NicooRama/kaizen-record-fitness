import { Document, Schema } from 'mongoose';
import { Routine } from "./routine.interface";
export declare const ExerciseSetSchema: Schema;
export declare const RoutineExerciseSchema: Schema;
export declare const ExerciseGroupSchema: Schema;
export declare const RestSchema: Schema;
export declare const RoutineDaySchema: Schema;
export declare const RoutineSchema: Schema;
export declare const RoutineModel: import("mongoose").Model<Routine & Document<any, any, any>, {}, {}>;

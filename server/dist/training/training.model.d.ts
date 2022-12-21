import { Document, Schema } from 'mongoose';
import { Training } from "./training.interface";
export declare const TrainingSchema: Schema;
export declare const TrainingModel: import("mongoose").Model<Training & Document<any, any, any>, {}, {}>;

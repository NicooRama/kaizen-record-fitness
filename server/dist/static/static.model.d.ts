import { Document, Schema } from 'mongoose';
import { Static } from "./static.interface";
export declare const StaticSchema: Schema;
export declare const StaticModel: import("mongoose").Model<Static & Document<any, any, any>, {}, {}>;

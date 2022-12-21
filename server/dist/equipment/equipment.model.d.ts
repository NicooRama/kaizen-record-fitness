import { Document, Schema } from 'mongoose';
import { Equipment } from "./equipment.interface";
export declare const EquipmentSchema: Schema;
export declare const EquipmentModel: import("mongoose").Model<Equipment & Document<any, any, any>, {}, {}>;

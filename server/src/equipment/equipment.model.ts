import {Document, model, Schema} from 'mongoose';
import {Equipment} from "./equipment.interface";

export const EquipmentSchema: Schema = new Schema(
    {

    }
);


export const EquipmentModel = model<Equipment & Document>('Equipment', EquipmentSchema, 'equipments');


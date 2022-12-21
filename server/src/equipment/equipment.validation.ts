import Joi from "joi";
import {Equipment} from "./equipment.interface";
import {checkExists} from "@consus/node-core";
import {EquipmentModel} from "./equipment.model";
import {metadataSchema, timemstampSchema} from "@consus/node-core";

const requiredFields = [];

const schemaToUpdate = Joi.object({
    ...metadataSchema,
    ...timemstampSchema,
});

const schemaToCreate = schemaToUpdate.fork(requiredFields, field => field.required());

export const equipmentValidationSchema = (forCreation: boolean) => forCreation ? schemaToCreate : schemaToUpdate;
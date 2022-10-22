import Joi from "joi";
import {Training} from "./training.interface";
import {checkExists} from "@consus/node-core";
import {TrainingModel} from "./training.model";
import {metadataSchema, timemstampSchema} from "@consus/node-core";

const requiredFields = [];

const schemaToUpdate = Joi.object({
    ...metadataSchema,
    ...timemstampSchema,
});

const schemaToCreate = schemaToUpdate.fork(requiredFields, field => field.required());

export const trainingValidationSchema = (forCreation: boolean) => forCreation ? schemaToCreate : schemaToUpdate;
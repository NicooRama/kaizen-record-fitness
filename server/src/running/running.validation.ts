import Joi from "joi";
import {metadataSchema, timemstampSchema} from "@consus/node-core";

const requiredFields = [];

const schemaToUpdate = Joi.object({
    _id: Joi.string(),
    userId: Joi.string(),
    date: Joi.date(),
    duration: Joi.number().required(),
    distance: Joi.number().required(),
    rate: Joi.number(),
    ...metadataSchema,
    ...timemstampSchema,
});

const schemaToCreate = schemaToUpdate.fork(requiredFields, field => field.required());

export const runningValidationSchema = (forCreation: boolean) => forCreation ? schemaToCreate : schemaToUpdate;

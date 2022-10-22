import Joi from "joi";
import {Routine} from "./routine.interface";
import {checkExists} from "@consus/node-core";
import {RoutineModel} from "./routine.model";
import {metadataSchema, timemstampSchema} from "@consus/node-core";

const requiredFields = [];

const schemaToUpdate = Joi.object({
    ...metadataSchema,
    ...timemstampSchema,
});

const schemaToCreate = schemaToUpdate.fork(requiredFields, field => field.required());

export const routineValidationSchema = (forCreation: boolean) => forCreation ? schemaToCreate : schemaToUpdate;
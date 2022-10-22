import Joi from "joi";
import {checkExists} from "@consus/node-core";
import {StaticTypeModel} from "./staticType.model";
import {metadataSchema, timemstampSchema} from "@consus/node-core";

//TODO: mejorar para que una misma funcion valide ambas cosas
export const checkStaticTypeNameExists = checkExists(StaticTypeModel, 'name');
export const validateUniqueStaticTypeAccessor = checkExists(StaticTypeModel, 'accessor');

const requiredFields = ['name', 'accessor'];

const schemaToUpdate = Joi.object({
    _id: Joi.string(),
    name: Joi.string().max(100),
    accessor: Joi.string().max(100),
    description: Joi.string().allow('').max(1000),
    ...metadataSchema,
    ...timemstampSchema,
});

const schemaToCreate = schemaToUpdate.fork(requiredFields, field => field.required());

export const staticTypeValidationSchema = (forCreation: boolean) => forCreation ? schemaToCreate : schemaToUpdate;

import Joi from "joi";
import {NextFunction, Response} from "express";
import {checkExists} from "@consus/node-core";
import {StaticTypeModel} from "./staticType.model";
import {metadataSchema, timemstampSchema} from "@consus/node-core";

/* En un PATCH el campo puede no venir (p. ej. solo se renombra): no hay nada que
   chequear, y `checkExists` de node-core falla con un valor `undefined`. */
const checkExistsIfPresent = (property: string) => {
    const check = checkExists(StaticTypeModel, property);
    return (req: Parameters<typeof check>[0], res: Response, next: NextFunction) =>
        req.body?.[property] === undefined ? next() : check(req, res, next);
};

//TODO: mejorar para que una misma funcion valide ambas cosas
export const checkStaticTypeNameExists = checkExistsIfPresent('name');
export const validateUniqueStaticTypeAccessor = checkExistsIfPresent('accessor');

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

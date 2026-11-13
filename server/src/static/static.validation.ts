import Joi from "joi";
import {StaticModel} from "./static.model";
import {NextFunction, Request, Response} from "express";
import {Invalid} from "@consus/node-core";
import {bodyError} from "@consus/node-core";
import {staticTypeValidationSchema} from "./staticType.validation";
import {metadataSchema, timemstampSchema} from "@consus/node-core";

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const checkStaticExists =async (req: Request, res: Response, next: NextFunction) => {
    const staticc = req.body;

    let query;
    let staticTypeName;
    if(req.params && req.params.id) {
        let persistedStatic;
        try {
            persistedStatic = await StaticModel.findById(req.params.id);
        } catch (e) {
            return next(e);
        }
        staticTypeName = persistedStatic.type.name;
        query = {
            _id: {$ne: req.params.id}
        };
    }else{
        staticTypeName = staticc.type.name;
        query = {};
    }

    let exists;
    try {
        exists = await StaticModel.exists({
            ...query,
            // Escapado: un nombre con paréntesis o `+` se compara tal cual, no como regex.
            name: {$regex: new RegExp(`^${escapeRegExp(String(staticc.name))}$`, 'i')},
            'type.name': staticTypeName
        });
    } catch (e) {
        return next(e);
    }

    if (!exists) {
        return next();
    }
    next(bodyError(new Invalid('name', 'is already in use')))
};

const requiredFields = ['name', 'type'];

const schemaToUpdate = Joi.object({
    _id: Joi.string(),
    name: Joi.string().max(100),
    description: Joi.string().max(1000),
    type: staticTypeValidationSchema(true),
    order: Joi.number(),
    ...metadataSchema,
    ...timemstampSchema,
});

const schemaToCreate = schemaToUpdate.fork(requiredFields, field => field.required());

export const staticValidationSchema = (forCreation: boolean) => forCreation ? schemaToCreate : schemaToUpdate;

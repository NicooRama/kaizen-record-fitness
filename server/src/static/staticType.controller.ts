import {NextFunction, Response} from "express";
import {LoggedRequest, MongoRequest} from "@consus/node-core";
import {staticTypeLogging} from "./staticType.logging";
import { StaticTypeModel } from "./staticType.model";
import {StaticModel} from "./static.model";
import {staticTypeMessages} from "./staticType.messages";

export const find = async (req: LoggedRequest & MongoRequest, res: Response, next: NextFunction) => {
    staticTypeLogging.find.start(req);
    let staticType;
    try {
        staticType = await StaticTypeModel.findById(req.params.id).lean();
    } catch (e) {
        staticTypeLogging.find.error(req,e);
        return next(e)
    }
    if(!staticType) {
        return res.json(null);
    }
    let statics;
    statics = await StaticModel.find({'type.accessor': staticType.accessor}).lean();
    return res.json({...staticType, values: statics});
}

/**
 * Modifica el tipo y lleva el cambio a sus valores.
 *
 * Cada valor guarda una copia del tipo (`type.name`, `type.accessor`), y el
 * control de duplicados al crear un valor busca por `type.name`: si el
 * renombre no se propagara, los valores quedarían colgados del nombre viejo.
 */
export const update = async (req: LoggedRequest & MongoRequest, res: Response, next: NextFunction) => {
    staticTypeLogging.update.start(req);
    try {
        const previous: any = await StaticTypeModel.findById(req.params.id).lean();
        if (!previous) {
            return res.status(404).json({message: staticTypeMessages.STATIC_TYPE_NOT_FOUND});
        }
        const updated: any = await StaticTypeModel.findByIdAndUpdate(req.params.id, req.body, {new: true}).lean();
        if (updated.name !== previous.name || updated.accessor !== previous.accessor || updated.description !== previous.description) {
            await StaticModel.updateMany({'type.accessor': previous.accessor}, {$set: {
                'type.name': updated.name,
                'type.accessor': updated.accessor,
                'type.description': updated.description,
            }});
        }
        res.json({message: staticTypeMessages.STATIC_TYPE_UPDATED_SUCCESSFULLY, data: updated});
    } catch (e) {
        staticTypeLogging.update.error(req, e);
        return next(e);
    }
    staticTypeLogging.update.finish(req);
}

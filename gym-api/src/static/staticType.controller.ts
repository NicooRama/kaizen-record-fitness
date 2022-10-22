import {NextFunction, Response} from "express";
import {LoggedRequest, MongoRequest} from "@consus/node-core";
import {staticTypeLogging} from "./staticType.logging";
import { StaticTypeModel } from "./staticType.model";
import {StaticModel} from "./static.model";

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

import { NextFunction, Response } from "express";
import { LoggedRequest, MongoRequest } from "@consus/node-core";
export declare const find: (req: LoggedRequest & MongoRequest, res: Response, next: NextFunction) => Promise<void | Response<any, Record<string, any>>>;

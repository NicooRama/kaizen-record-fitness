import { NextFunction, Response } from "express";
import { ApiLogger } from "@consus/node-core";
import { LoggedRequest } from "@consus/node-core";
export declare const createGymErrorHandler: (logger: ApiLogger) => (error: Error, req: LoggedRequest, res: Response, next: NextFunction) => Response;

import { LoggedRequest } from "@consus/node-core";
import { Response, NextFunction } from "express";
export declare const uploadImages: (req: LoggedRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const addBaseId: (req: LoggedRequest, res: Response, next: NextFunction) => Promise<void>;

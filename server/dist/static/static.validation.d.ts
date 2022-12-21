import Joi from "joi";
import { NextFunction, Request, Response } from "express";
export declare const checkStaticExists: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const staticValidationSchema: (forCreation: boolean) => Joi.ObjectSchema<any>;

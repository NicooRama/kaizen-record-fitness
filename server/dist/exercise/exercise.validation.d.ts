/// <reference types="express" />
/// <reference types="qs" />
import Joi from "joi";
export declare const checkExerciseExists: (req: import("@consus/node-core").UserRequest, res: import("express").Response<any, Record<string, any>>, next: import("express").NextFunction) => Promise<void>;
export declare const checkSystemExerciseExists: (req: import("express").Request<import("express-serve-static-core").ParamsDictionary, any, any, import("qs").ParsedQs, Record<string, any>>, res: import("express").Response<any, Record<string, any>>, next: import("express").NextFunction) => Promise<void>;
export declare const exerciseValidationSchema: (forCreation: boolean) => Joi.ObjectSchema<any>;

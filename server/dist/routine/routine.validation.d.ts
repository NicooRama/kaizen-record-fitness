/// <reference types="express" />
/// <reference types="qs" />
import Joi from "joi";
export declare const checkRoutineExists: (req: import("@consus/node-core").UserRequest, res: import("express").Response<any, Record<string, any>>, next: import("express").NextFunction) => Promise<void>;
export declare const checkSystemRoutineExists: (req: import("express").Request<import("express-serve-static-core").ParamsDictionary, any, any, import("qs").ParsedQs, Record<string, any>>, res: import("express").Response<any, Record<string, any>>, next: import("express").NextFunction) => Promise<void>;
export declare const exerciseSetSchema: Joi.ObjectSchema<any>;
export declare const routineExerciseSchema: Joi.ObjectSchema<any>;
export declare const exerciseGroupSchema: Joi.ObjectSchema<any>;
export declare const routineDaySchema: Joi.ObjectSchema<any>;
export declare const routineValidationSchema: (forCreation: boolean) => Joi.ObjectSchema<any>;

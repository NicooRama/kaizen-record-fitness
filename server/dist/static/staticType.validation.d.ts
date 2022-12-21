/// <reference types="express" />
import Joi from "joi";
export declare const checkStaticTypeNameExists: (req: import("@consus/node-core").UserRequest, res: import("express").Response<any, Record<string, any>>, next: import("express").NextFunction) => Promise<void>;
export declare const validateUniqueStaticTypeAccessor: (req: import("@consus/node-core").UserRequest, res: import("express").Response<any, Record<string, any>>, next: import("express").NextFunction) => Promise<void>;
export declare const staticTypeValidationSchema: (forCreation: boolean) => Joi.ObjectSchema<any>;

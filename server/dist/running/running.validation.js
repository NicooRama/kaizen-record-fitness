"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.runningValidationSchema = void 0;
const joi_1 = __importDefault(require("joi"));
const node_core_1 = require("@consus/node-core");
const requiredFields = [];
const schemaToUpdate = joi_1.default.object(Object.assign(Object.assign({ _id: joi_1.default.string(), userId: joi_1.default.string(), date: joi_1.default.date(), duration: joi_1.default.number().required(), distance: joi_1.default.number().required(), rate: joi_1.default.number() }, node_core_1.metadataSchema), node_core_1.timemstampSchema));
const schemaToCreate = schemaToUpdate.fork(requiredFields, field => field.required());
const runningValidationSchema = (forCreation) => forCreation ? schemaToCreate : schemaToUpdate;
exports.runningValidationSchema = runningValidationSchema;
//# sourceMappingURL=running.validation.js.map
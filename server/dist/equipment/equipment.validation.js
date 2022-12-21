"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.equipmentValidationSchema = void 0;
const joi_1 = __importDefault(require("joi"));
const node_core_1 = require("@consus/node-core");
const requiredFields = [];
const schemaToUpdate = joi_1.default.object(Object.assign(Object.assign({}, node_core_1.metadataSchema), node_core_1.timemstampSchema));
const schemaToCreate = schemaToUpdate.fork(requiredFields, field => field.required());
const equipmentValidationSchema = (forCreation) => forCreation ? schemaToCreate : schemaToUpdate;
exports.equipmentValidationSchema = equipmentValidationSchema;
//# sourceMappingURL=equipment.validation.js.map
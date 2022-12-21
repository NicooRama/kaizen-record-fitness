"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.staticTypeValidationSchema = exports.validateUniqueStaticTypeAccessor = exports.checkStaticTypeNameExists = void 0;
const joi_1 = __importDefault(require("joi"));
const node_core_1 = require("@consus/node-core");
const staticType_model_1 = require("./staticType.model");
const node_core_2 = require("@consus/node-core");
//TODO: mejorar para que una misma funcion valide ambas cosas
exports.checkStaticTypeNameExists = (0, node_core_1.checkExists)(staticType_model_1.StaticTypeModel, 'name');
exports.validateUniqueStaticTypeAccessor = (0, node_core_1.checkExists)(staticType_model_1.StaticTypeModel, 'accessor');
const requiredFields = ['name', 'accessor'];
const schemaToUpdate = joi_1.default.object(Object.assign(Object.assign({ _id: joi_1.default.string(), name: joi_1.default.string().max(100), accessor: joi_1.default.string().max(100), description: joi_1.default.string().allow('').max(1000) }, node_core_2.metadataSchema), node_core_2.timemstampSchema));
const schemaToCreate = schemaToUpdate.fork(requiredFields, field => field.required());
const staticTypeValidationSchema = (forCreation) => forCreation ? schemaToCreate : schemaToUpdate;
exports.staticTypeValidationSchema = staticTypeValidationSchema;
//# sourceMappingURL=staticType.validation.js.map
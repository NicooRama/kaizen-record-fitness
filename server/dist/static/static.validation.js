"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.staticValidationSchema = exports.checkStaticExists = void 0;
const joi_1 = __importDefault(require("joi"));
const static_model_1 = require("./static.model");
const node_core_1 = require("@consus/node-core");
const node_core_2 = require("@consus/node-core");
const staticType_validation_1 = require("./staticType.validation");
const node_core_3 = require("@consus/node-core");
const checkStaticExists = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const staticc = req.body;
    let query;
    let staticTypeName;
    if (req.params && req.params.id) {
        let persistedStatic;
        try {
            persistedStatic = yield static_model_1.StaticModel.findById(req.params.id);
        }
        catch (e) {
            return next(e);
        }
        staticTypeName = persistedStatic.type.name;
        query = {
            _id: { $ne: req.params.id }
        };
    }
    else {
        staticTypeName = staticc.type.name;
        query = {};
    }
    let exists;
    try {
        exists = yield static_model_1.StaticModel.exists(Object.assign(Object.assign({}, query), { name: { $regex: new RegExp(`^${staticc.name}$`, 'i') }, 'type.name': staticTypeName }));
    }
    catch (e) {
        return next(e);
    }
    if (!exists) {
        return next();
    }
    next((0, node_core_2.bodyError)(new node_core_1.Invalid('name', 'is already in use')));
});
exports.checkStaticExists = checkStaticExists;
const requiredFields = ['name', 'type'];
const schemaToUpdate = joi_1.default.object(Object.assign(Object.assign({ _id: joi_1.default.string(), name: joi_1.default.string().max(100), description: joi_1.default.string().max(1000), type: (0, staticType_validation_1.staticTypeValidationSchema)(true), order: joi_1.default.number() }, node_core_3.metadataSchema), node_core_3.timemstampSchema));
const schemaToCreate = schemaToUpdate.fork(requiredFields, field => field.required());
const staticValidationSchema = (forCreation) => forCreation ? schemaToCreate : schemaToUpdate;
exports.staticValidationSchema = staticValidationSchema;
//# sourceMappingURL=static.validation.js.map
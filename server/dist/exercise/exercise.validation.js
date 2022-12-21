"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.exerciseValidationSchema = exports.checkSystemExerciseExists = exports.checkExerciseExists = void 0;
const joi_1 = __importDefault(require("joi"));
const exercise_model_1 = require("./exercise.model");
const node_core_1 = require("@consus/node-core");
exports.checkExerciseExists = (0, node_core_1.checkExistsInUserOrSystem)(exercise_model_1.ExerciseModel, 'name');
exports.checkSystemExerciseExists = (0, node_core_1.checkExistsInSystem)(exercise_model_1.ExerciseModel, 'name');
const requiredFields = ['name', 'group'];
const imageValidation = joi_1.default.object({
    _id: joi_1.default.string(),
    url: joi_1.default.string().max(5000),
    storedUrl: joi_1.default.string().max(5000),
    file: joi_1.default.string().allow(''),
});
const staticValidation = joi_1.default.object(Object.assign(Object.assign({ _id: joi_1.default.string(), name: joi_1.default.string().max(250).required(), type: joi_1.default.object({
        _id: joi_1.default.string(),
        name: joi_1.default.string(),
        description: joi_1.default.string().allow(''),
        accessor: joi_1.default.string(),
    }) }, node_core_1.metadataSchema), node_core_1.timemstampSchema));
const schemaToUpdate = joi_1.default.object(Object.assign(Object.assign({ _id: joi_1.default.string(), baseId: joi_1.default.string(), userId: joi_1.default.string(), name: joi_1.default.string().max(250), group: staticValidation, mainMuscle: staticValidation, secondaryMuscles: joi_1.default.array().items(staticValidation), images: joi_1.default.array().items(imageValidation), description: joi_1.default.string().allow('').max(5000), observations: joi_1.default.array().items(joi_1.default.string().max(1000)), steps: joi_1.default.array().items(joi_1.default.string().max(1000)), videos: joi_1.default.array().items(joi_1.default.string().max(5000)), howTo: joi_1.default.object({
        _id: joi_1.default.string(),
        shouldDo: joi_1.default.array().items(joi_1.default.string().max(1000)),
        shouldNotDo: joi_1.default.array().items(joi_1.default.string().max(1000)),
    }), plans: joi_1.default.array().items(staticValidation), action: staticValidation.allow(null), requiredEquipments: joi_1.default.array().items(staticValidation), modalities: joi_1.default.array().items(staticValidation), tags: joi_1.default.array().items(staticValidation) }, node_core_1.metadataSchema), node_core_1.timemstampSchema));
const schemaToCreate = schemaToUpdate.fork(requiredFields, field => field.required());
const exerciseValidationSchema = (forCreation) => forCreation ? schemaToCreate : schemaToUpdate;
exports.exerciseValidationSchema = exerciseValidationSchema;
//# sourceMappingURL=exercise.validation.js.map
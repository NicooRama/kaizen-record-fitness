"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.trainingValidationSchema = exports.checkSystemTrainingExists = exports.checkTrainingExists = void 0;
const joi_1 = __importDefault(require("joi"));
const node_core_1 = require("@consus/node-core");
const training_model_1 = require("./training.model");
const routine_validation_1 = require("../routine/routine.validation");
const static_validation_1 = require("../static/static.validation");
const exercise_validation_1 = require("../exercise/exercise.validation");
exports.checkTrainingExists = (0, node_core_1.checkExistsInUserOrSystem)(training_model_1.TrainingModel, 'name');
exports.checkSystemTrainingExists = (0, node_core_1.checkExistsInSystem)(training_model_1.TrainingModel, 'name');
const trainingExerciseSetSchema = joi_1.default.object({
    _id: joi_1.default.string(),
    quantity: joi_1.default.string().max(10),
    type: joi_1.default.string().valid('time', 'quantity', 'min-max', 'failure'),
    value: joi_1.default.string().allow(''),
    weight: joi_1.default.number().allow(null, ''),
});
const trainingExerciseSchema = joi_1.default.object({
    _id: joi_1.default.string(),
    base: (0, exercise_validation_1.exerciseValidationSchema)(true),
    sets: joi_1.default.array().items(routine_validation_1.exerciseSetSchema),
    description: joi_1.default.string().allow('').max(1000),
    nextSet: joi_1.default.string().allow(null).valid('increase', 'decrease', 'keep'),
    observations: joi_1.default.array().items(joi_1.default.string().max(1000)),
    performedSets: joi_1.default.array().items(trainingExerciseSetSchema),
});
const trainingExerciseGroupSchema = joi_1.default.object({
    date: joi_1.default.date().allow(null),
    _id: joi_1.default.string(),
    type: joi_1.default.string().valid('normal', 'superset'),
    rest: joi_1.default.number().allow(null),
    exercises: joi_1.default.array().items(trainingExerciseSchema),
});
const trainingDaySchema = joi_1.default.object({
    _id: joi_1.default.string(),
    date: joi_1.default.date().allow(null),
    description: joi_1.default.string().allow('').max(5000),
    requiredEquipments: joi_1.default.array().items((0, static_validation_1.staticValidationSchema)(true)),
    rest: joi_1.default.object({
        _id: joi_1.default.string(),
        time: joi_1.default.number().allow(null),
        description: joi_1.default.string().allow('').max(1000)
    }),
    serieType: joi_1.default.string().valid('conventional', 'rounds'),
    roundsQuantity: joi_1.default.number(),
    exerciseGroups: joi_1.default.array().items(trainingExerciseGroupSchema),
});
const requiredFields = ['name', 'routine'];
const schemaToUpdate = joi_1.default.object(Object.assign(Object.assign({ _id: joi_1.default.string(), userId: joi_1.default.string(), name: joi_1.default.string().max(500), startDate: joi_1.default.date(), endDate: joi_1.default.date(), routine: (0, routine_validation_1.routineValidationSchema)(true), days: joi_1.default.array().items(trainingDaySchema) }, node_core_1.metadataSchema), node_core_1.timemstampSchema));
const schemaToCreate = schemaToUpdate.fork(requiredFields, field => field.required());
const trainingValidationSchema = (forCreation) => forCreation ? schemaToCreate : schemaToUpdate;
exports.trainingValidationSchema = trainingValidationSchema;
//# sourceMappingURL=training.validation.js.map
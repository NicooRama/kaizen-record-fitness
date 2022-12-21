"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.routineValidationSchema = exports.routineDaySchema = exports.exerciseGroupSchema = exports.routineExerciseSchema = exports.exerciseSetSchema = exports.checkSystemRoutineExists = exports.checkRoutineExists = void 0;
const joi_1 = __importDefault(require("joi"));
const node_core_1 = require("@consus/node-core");
const routine_model_1 = require("./routine.model");
const node_core_2 = require("@consus/node-core");
const exercise_validation_1 = require("../exercise/exercise.validation");
const static_validation_1 = require("../static/static.validation");
exports.checkRoutineExists = (0, node_core_1.checkExistsInUserOrSystem)(routine_model_1.RoutineModel, 'name');
exports.checkSystemRoutineExists = (0, node_core_1.checkExistsInSystem)(routine_model_1.RoutineModel, 'name');
exports.exerciseSetSchema = joi_1.default.object({
    _id: joi_1.default.string(),
    quantity: joi_1.default.string().max(10),
    type: joi_1.default.string().valid('time', 'quantity', 'min-max', 'failure'),
});
exports.routineExerciseSchema = joi_1.default.object({
    _id: joi_1.default.string(),
    base: (0, exercise_validation_1.exerciseValidationSchema)(true),
    sets: joi_1.default.array().items(exports.exerciseSetSchema),
    description: joi_1.default.string().allow('').max(1000),
});
exports.exerciseGroupSchema = joi_1.default.object({
    _id: joi_1.default.string(),
    type: joi_1.default.string().valid('normal', 'superset'),
    exercises: joi_1.default.array().items(exports.routineExerciseSchema),
    rest: joi_1.default.number().allow(null),
});
exports.routineDaySchema = joi_1.default.object({
    _id: joi_1.default.string(),
    description: joi_1.default.string().allow('').max(5000),
    exerciseGroups: joi_1.default.array().items(exports.exerciseGroupSchema),
    requiredEquipments: joi_1.default.array().items((0, static_validation_1.staticValidationSchema)(true)),
    rest: joi_1.default.object({
        _id: joi_1.default.string(),
        time: joi_1.default.number().allow(null),
        description: joi_1.default.string().allow('').max(1000)
    }),
    serieType: joi_1.default.string().valid('conventional', 'rounds'),
    roundsQuantity: joi_1.default.number(),
});
const requiredFields = ['name', 'type', 'days'];
const schemaToUpdate = joi_1.default.object(Object.assign(Object.assign({ _id: joi_1.default.string(), userId: joi_1.default.string(), baseId: joi_1.default.string(), name: joi_1.default.string().max(250), goal: joi_1.default.string().max(250), description: joi_1.default.string().allow('').max(5000), type: joi_1.default.string().valid('daily', 'cyclical'), days: joi_1.default.array().items(exports.routineDaySchema), modalities: joi_1.default.array().items((0, static_validation_1.staticValidationSchema)(true)) }, node_core_2.metadataSchema), node_core_2.timemstampSchema));
const schemaToCreate = schemaToUpdate.fork(requiredFields, field => field.required());
const routineValidationSchema = (forCreation) => forCreation ? schemaToCreate : schemaToUpdate;
exports.routineValidationSchema = routineValidationSchema;
//# sourceMappingURL=routine.validation.js.map
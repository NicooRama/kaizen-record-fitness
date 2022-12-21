"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoutineModel = exports.RoutineSchema = exports.RoutineDaySchema = exports.RestSchema = exports.ExerciseGroupSchema = exports.RoutineExerciseSchema = exports.ExerciseSetSchema = void 0;
const mongoose_1 = require("mongoose");
const static_model_1 = require("../static/static.model");
const exercise_model_1 = require("../exercise/exercise.model");
exports.ExerciseSetSchema = new mongoose_1.Schema({
    quantity: String,
    type: String,
});
exports.RoutineExerciseSchema = new mongoose_1.Schema({
    base: exercise_model_1.ExerciseSchema,
    sets: [exports.ExerciseSetSchema],
    description: String
});
exports.ExerciseGroupSchema = new mongoose_1.Schema({
    type: String,
    exercises: [exports.RoutineExerciseSchema],
    rest: Number,
});
exports.RestSchema = new mongoose_1.Schema({
    time: Number,
    description: String,
});
exports.RoutineDaySchema = new mongoose_1.Schema({
    description: String,
    exerciseGroups: [exports.ExerciseGroupSchema],
    requiredEquipments: [static_model_1.StaticSchema],
    rest: exports.RestSchema,
    serieType: String,
    roundsQuantity: Number,
});
exports.RoutineSchema = new mongoose_1.Schema({
    baseId: String,
    userId: String,
    name: String,
    goal: String,
    type: String,
    description: String,
    days: [exports.RoutineDaySchema],
    modalities: [static_model_1.StaticSchema],
});
exports.RoutineModel = (0, mongoose_1.model)('Routine', exports.RoutineSchema, 'routines');
//# sourceMappingURL=routine.model.js.map
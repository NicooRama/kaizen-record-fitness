"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrainingModel = exports.TrainingSchema = void 0;
const mongoose_1 = require("mongoose");
const routine_model_1 = require("../routine/routine.model");
const PerformedSet = new mongoose_1.Schema(Object.assign(Object.assign({}, routine_model_1.ExerciseSetSchema.obj), { value: String, weight: Number }));
const TrainingExerciseSchema = new mongoose_1.Schema(Object.assign(Object.assign({}, routine_model_1.RoutineExerciseSchema.obj), { nextSet: String, observations: [String], performedSets: [PerformedSet] }), { timestamps: true });
const TrainingExerciseGroupSchema = new mongoose_1.Schema(Object.assign(Object.assign({}, routine_model_1.ExerciseGroupSchema.obj), { exercises: [TrainingExerciseSchema] }));
const TrainingDaySchema = new mongoose_1.Schema(Object.assign(Object.assign({}, routine_model_1.RoutineDaySchema.obj), { exerciseGroups: [TrainingExerciseGroupSchema] }));
exports.TrainingSchema = new mongoose_1.Schema({
    name: String,
    userId: String,
    startDate: Date,
    endDate: Date,
    routine: routine_model_1.RoutineSchema,
    days: [TrainingDaySchema]
});
exports.TrainingModel = (0, mongoose_1.model)('Training', exports.TrainingSchema, 'trainings');
//# sourceMappingURL=training.model.js.map
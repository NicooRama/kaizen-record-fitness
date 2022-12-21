"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExerciseModel = exports.ExerciseSchema = void 0;
const mongoose_1 = require("mongoose");
const static_model_1 = require("../static/static.model");
const ImageSchema = new mongoose_1.Schema({
    url: String,
    storedUrl: String,
});
const HowToSchema = new mongoose_1.Schema({
    shouldDo: [String],
    shouldNotDo: [String],
});
exports.ExerciseSchema = new mongoose_1.Schema({
    baseId: String,
    userId: String,
    name: String,
    group: static_model_1.StaticSchema,
    mainMuscle: static_model_1.StaticSchema,
    secondaryMuscles: [static_model_1.StaticSchema],
    images: [ImageSchema],
    description: String,
    observations: [String],
    videos: [String],
    plans: [static_model_1.StaticSchema],
    action: static_model_1.StaticSchema,
    requiredEquipments: [static_model_1.StaticSchema],
    modalities: [static_model_1.StaticSchema],
    howTo: HowToSchema,
    steps: [String],
});
exports.ExerciseModel = (0, mongoose_1.model)('Exercise', exports.ExerciseSchema, 'exercises');
//# sourceMappingURL=exercise.model.js.map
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrainingService = void 0;
const training_model_1 = require("./training.model");
const mongoose_1 = require("mongoose");
const findTrainingExerciseHistory = (userId, baseId) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield training_model_1.TrainingModel.aggregate([
        {
            $match: {
                userId: userId
            }
        },
        {
            $unwind: "$days"
        },
        {
            $unwind: "$days.exerciseGroups"
        },
        {
            $unwind: "$days.exerciseGroups.exercises"
        },
        {
            $match: {
                $or: [
                    {
                        "days.exerciseGroups.exercises.base._id": mongoose_1.Types.ObjectId(baseId),
                    },
                    {
                        "days.exerciseGroups.exercises.base.baseId": mongoose_1.Types.ObjectId(baseId),
                    }
                ]
            }
        },
        {
            $addFields: {
                "days.exerciseGroups.exercises.dayId": "$days._id"
            }
        },
        {
            $addFields: {
                "days.exerciseGroups.exercises.trainingId": "$_id"
            }
        },
        {
            $group: {
                _id: "$days.exerciseGroups.exercises.base.baseId",
                base: { $last: "$days.exerciseGroups.exercises.base" },
                exercises: { $push: "$days.exerciseGroups.exercises" }
            }
        },
        {
            $project: {
                _id: 0,
                "exercises.base": 0
            }
        }
    ]).exec();
    return result.length > 0 ? result[0] : { base: null, exercises: [] };
});
exports.TrainingService = {
    findTrainingExerciseHistory
};
//# sourceMappingURL=training.service.js.map
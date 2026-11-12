import {TrainingModel} from "./training.model";
import {Types} from "mongoose";
import {TrainingExerciseHistory} from "./training.interface";

const findTrainingExerciseHistory = async (userId: string, baseId: string): Promise<TrainingExerciseHistory> => {
    const result: TrainingExerciseHistory[] = await TrainingModel.aggregate([
        {
            $match: {
                userId: userId
            }
        },
        {
            // El índice del día es el de la ruta para abrirlo (/entrenamientos/:id/dias/:dayIndex).
            $unwind: {path: "$days", includeArrayIndex: "dayIndex"}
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
                        "days.exerciseGroups.exercises.base._id": new Types.ObjectId(baseId),
                    },
                    {
                        "days.exerciseGroups.exercises.base.baseId": new Types.ObjectId(baseId),
                    }
                ]
            }
        },
        {
            $addFields: {
                "days.exerciseGroups.exercises.dayId": "$days._id",
                // La fecha en que se registró el día; es la que tiene que mostrar el historial.
                "days.exerciseGroups.exercises.dayDate": "$days.date",
                "days.exerciseGroups.exercises.dayIndex": "$dayIndex"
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
    return result.length > 0 ? result[0] : {base: null, exercises: []};
}

export const TrainingService = {
    findTrainingExerciseHistory
}

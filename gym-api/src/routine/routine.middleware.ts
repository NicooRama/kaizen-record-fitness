import { Request, Response, NextFunction } from "express";
import {ExerciseGroup, RoutineDay, RoutineExercise} from "./routine.interface";

export const calculateRequiredEquipment = (req: Request, res: Response, next: NextFunction) => {
    const routine = req.body;
    routine.days.forEach((routineDay: RoutineDay) => {
        let requiredEquipments = [];
        routineDay.exerciseGroups.forEach((exerciseGroup: ExerciseGroup) => {
            exerciseGroup.exercises.forEach((routineExercise: RoutineExercise) => {
                requiredEquipments = [...requiredEquipments, ...routineExercise.base.requiredEquipments];
            })
        });
        //without duplicated
        routineDay.requiredEquipments = [...new Map(requiredEquipments.map(item => [item._id, item])).values()];
    });
    next();
}

import {Document, model, Schema} from 'mongoose';
import {Routine} from "./routine.interface";
import {StaticSchema} from "../static/static.model";
import {ExerciseSchema} from "../exercise/exercise.model";

export const ExerciseSetSchema: Schema = new Schema(
    {
        quantity: String,
        type: String,
    }
)

export const RoutineExerciseSchema: Schema = new Schema(
    {
        base: ExerciseSchema,
        sets: [ExerciseSetSchema],
        description: String
    }
)

export const ExerciseGroupSchema: Schema = new Schema(
    {
        type: String,
        exercises: [RoutineExerciseSchema],
        rest: Number,
    }
)

export const RestSchema: Schema = new Schema(
    {
        time: Number,
        description: String,
    }
)

export const RoutineDaySchema: Schema = new Schema(
    {
        description: String,
        exerciseGroups: [ExerciseGroupSchema],
        requiredEquipments: [StaticSchema],
        rest: RestSchema,
        serieType: String,
        roundsQuantity: Number,
    }
)

export const RoutineSchema: Schema = new Schema(
    {
        baseId: String,
        userId: String,
        name: String,
        goal: String,
        type: String,
        description: String,
        days: [RoutineDaySchema],
        modalities: [StaticSchema],
    }
);


export const RoutineModel = model<Routine & Document>('Routine', RoutineSchema, 'routines');


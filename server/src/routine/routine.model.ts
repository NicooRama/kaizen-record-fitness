import {Document, model, Schema} from 'mongoose';
import {Routine} from "./routine.interface";
import {StaticSchema} from "../static/static.model";
import {ExerciseSchema} from "../exercise/exercise.model";

export const ExerciseSetSchema: Schema = new Schema(
    {
        quantity: String,
        type: String,
        weight: Number, // kg objetivo de la serie
    }
)

export const RoutineExerciseSchema: Schema = new Schema(
    {
        base: ExerciseSchema,
        sets: [ExerciseSetSchema],
        description: String,
        unit: String, // reps | seconds | minutes: en qué se mide la cantidad de cada serie
        tempo: String, // ej. "3-1-1-0"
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
        restBetweenExercises: Number, // segundos, solo en días por rondas
        restBetweenRounds: Number, // segundos, solo en días por rondas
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


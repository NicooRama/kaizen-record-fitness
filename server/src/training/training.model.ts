import {Document, model, Schema} from 'mongoose';
import {Training} from "./training.interface";
import {
    ExerciseGroupSchema,
    ExerciseSetSchema,
    RoutineDaySchema,
    RoutineExerciseSchema,
    RoutineSchema
} from "../routine/routine.model";

const PerformedSet = new Schema(
    {
        ...ExerciseSetSchema.obj,
        value: String,
        weight: Number,
    }
)

const TrainingExerciseSchema = new Schema(
    {
        ...RoutineExerciseSchema.obj,
        nextSet: String,
        observations: [String],
        performedSets: [PerformedSet]
    }, {timestamps: true}
)

const TrainingExerciseGroupSchema = new Schema(
    {
        ...ExerciseGroupSchema.obj,
        exercises: [TrainingExerciseSchema]
    }
)

const TrainingDaySchema: Schema = new Schema(
    {
        ...RoutineDaySchema.obj,
        // Cuándo se registró el día. Faltaba en el schema y Mongoose la descartaba
        // en silencio: ningún día guardado hasta ahora tiene fecha.
        date: Date,
        exerciseGroups: [TrainingExerciseGroupSchema]
    }
)

export const TrainingSchema: Schema = new Schema(
    {
        name: String,
        userId: String,
        startDate: Date,
        endDate: Date,
        routine: RoutineSchema,
        days: [TrainingDaySchema]
    }, {timestamps: true}
);

export const TrainingModel = model<Training & Document>('Training', TrainingSchema, 'trainings');


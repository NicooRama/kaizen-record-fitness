import {Document, model, Schema} from 'mongoose';
import {Exercise} from "./exercise.interface";
import {StaticSchema} from "../static/static.model";

const MediaSchema: Schema = new Schema(
    {
        url: String,
        storedUrl: String,
    }
);

const HowToSchema: Schema = new Schema(
    {
        shouldDo: [String],
        shouldNotDo: [String],
    }
)

export const ExerciseSchema: Schema = new Schema(
    {
        baseId: String,
        userId: String,
        name: String,
        group: StaticSchema,
        mainMuscle: StaticSchema,
        secondaryMuscles: [StaticSchema],
        images: [MediaSchema],
        description: String,
        observations: [String],
        videos: [MediaSchema],
        plans: [StaticSchema],
        action: StaticSchema,
        requiredEquipments: [StaticSchema],
        modalities: [StaticSchema],
        howTo: HowToSchema,
        steps: [String],
    }
);


export const ExerciseModel = model<Exercise & Document>('Exercise', ExerciseSchema, 'exercises');


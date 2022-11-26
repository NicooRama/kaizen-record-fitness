import Joi from "joi";
import {checkExistsInSystem, checkExistsInUserOrSystem, metadataSchema, timemstampSchema} from "@consus/node-core";
import {TrainingModel} from "./training.model";
import {
    exerciseGroupSchema, exerciseSetSchema,
    routineDaySchema,
    routineExerciseSchema,
    routineValidationSchema
} from "../routine/routine.validation";

export const checkTrainingExists = checkExistsInUserOrSystem(TrainingModel, 'name');
export const checkSystemTrainingExists = checkExistsInSystem(TrainingModel, 'name');

const trainingExerciseSetSchema = exerciseSetSchema.concat(Joi.object({
    value: Joi.number(),
}))

const trainingExerciseSchema = routineExerciseSchema.concat(Joi.object({
    nextSet: Joi.string().valid('increase', 'decrease', 'keep'),
    observations: Joi.array().items(Joi.string().max(1000)),
    performedSets: Joi.array().items(trainingExerciseSetSchema),
}))

const trainingExerciseGroupSchema = exerciseGroupSchema.concat(Joi.object({
    exercises: Joi.array().items(trainingExerciseSchema),
}))

const trainingDaySchema = routineDaySchema.concat(Joi.object({
    exerciseGroups: Joi.array().items(trainingExerciseGroupSchema),
}));

const requiredFields = ['name', 'routine'];

const schemaToUpdate = Joi.object({
    _id: Joi.string(),
    userId: Joi.string(),
    name: Joi.string().max(500),
    startDate: Joi.date(),
    endDate: Joi.date(),
    routine: routineValidationSchema(true),
    days: Joi.array().items(Joi.array().items(trainingDaySchema)),
    ...metadataSchema,
    ...timemstampSchema,
});

const schemaToCreate = schemaToUpdate.fork(requiredFields, field => field.required());

export const trainingValidationSchema = (forCreation: boolean) => forCreation ? schemaToCreate : schemaToUpdate;

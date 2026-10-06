import Joi from "joi";
import {checkExistsInSystem, checkExistsInUserOrSystem, metadataSchema, timemstampSchema} from "@consus/node-core";
import {TrainingModel} from "./training.model";
import {
    exerciseGroupSchema, exerciseSetSchema,
    routineDaySchema,
    routineExerciseSchema,
    routineValidationSchema
} from "../routine/routine.validation";
import {staticValidationSchema} from "../static/static.validation";
import {exerciseValidationSchema} from "../exercise/exercise.validation";

export const checkTrainingExists = checkExistsInUserOrSystem(TrainingModel, 'name');
export const checkSystemTrainingExists = checkExistsInSystem(TrainingModel, 'name');

const trainingExerciseSetSchema = Joi.object({
    _id: Joi.string(),
    quantity: Joi.string().max(10),
    type: Joi.string().valid('time', 'quantity', 'min-max', 'failure'),
    value: Joi.any().allow(''),
    weight: Joi.number().allow(null, ''),
    ...metadataSchema,
    ...timemstampSchema,
})

const trainingExerciseSchema = Joi.object({
    _id: Joi.string(),
    base: exerciseValidationSchema(true),
    sets: Joi.array().items(exerciseSetSchema),
    description: Joi.string().allow('').max(1000),
    nextSet: Joi.string().allow(null, '').valid('increase', 'decrease', 'keep'),
    observations: Joi.array().items(Joi.string().max(1000)),
    performedSets: Joi.array().items(trainingExerciseSetSchema),
    ...metadataSchema,
    ...timemstampSchema,
})

const trainingExerciseGroupSchema = Joi.object({
    date: Joi.date().allow(null),
    _id: Joi.string(),
    type: Joi.string().valid('normal', 'superset'),
    rest: Joi.number().allow(null),
    exercises: Joi.array().items(trainingExerciseSchema),
    ...metadataSchema,
    ...timemstampSchema,
})

const trainingDaySchema = Joi.object({
    _id: Joi.string(),
    date: Joi.date().allow(null),
    description: Joi.string().allow('').max(5000),
    requiredEquipments: Joi.array().items(staticValidationSchema(true)),
    rest: Joi.object({
        _id: Joi.string(),
        time: Joi.number().allow(null),
        description: Joi.string().allow('').max(1000)
    }),
    serieType: Joi.string().valid('conventional', 'rounds'),
    roundsQuantity: Joi.number(),
    exerciseGroups: Joi.array().items(trainingExerciseGroupSchema),
    ...metadataSchema,
    ...timemstampSchema,
});

const requiredFields = ['name', 'routine'];

const schemaToUpdate = Joi.object({
    _id: Joi.string(),
    userId: Joi.string(),
    name: Joi.string().max(500),
    startDate: Joi.date(),
    endDate: Joi.date(),
    routine: routineValidationSchema(true),
    days: Joi.array().items(trainingDaySchema),
    ...metadataSchema,
    ...timemstampSchema,
});

const schemaToCreate = schemaToUpdate.fork(requiredFields, field => field.required());

export const trainingValidationSchema = (forCreation: boolean) => forCreation ? schemaToCreate : schemaToUpdate;

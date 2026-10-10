import Joi from "joi";
import {Routine} from "./routine.interface";
import {checkExists, checkExistsInSystem, checkExistsInUserOrSystem} from "@consus/node-core";
import {RoutineModel} from "./routine.model";
import {metadataSchema, timemstampSchema} from "@consus/node-core";
import {exerciseValidationSchema} from "../exercise/exercise.validation";
import {staticValidationSchema} from "../static/static.validation";

export const checkRoutineExists = checkExistsInUserOrSystem(RoutineModel, 'name');
export const checkSystemRoutineExists = checkExistsInSystem(RoutineModel, 'name');

export const exerciseUnits = ['reps', 'seconds', 'minutes'];

export const exerciseSetSchema = Joi.object({
    _id: Joi.string(),
    quantity: Joi.string().max(10),
    type: Joi.string().valid('time', 'quantity', 'min-max', 'failure'),
    weight: Joi.number().min(0).allow(null),
})

export const routineExerciseSchema = Joi.object({
    _id: Joi.string(),
    base: exerciseValidationSchema(true),
    sets: Joi.array().items(exerciseSetSchema),
    description: Joi.string().allow('').max(1000),
    unit: Joi.string().valid(...exerciseUnits),
    tempo: Joi.string().allow('').max(20),
})

export const exerciseGroupSchema = Joi.object({
    _id: Joi.string(),
    type: Joi.string().valid('normal', 'superset'),
    exercises: Joi.array().items(routineExerciseSchema),
    rest: Joi.number().allow(null),
});

export const routineDaySchema = Joi.object({
    _id: Joi.string(),
    description: Joi.string().allow('').max(5000),
    exerciseGroups: Joi.array().items(exerciseGroupSchema),
    requiredEquipments: Joi.array().items(staticValidationSchema(true)),
    rest: Joi.object({
        _id: Joi.string(),
        time: Joi.number().allow(null),
        description: Joi.string().allow('').max(1000)
    }),
    serieType: Joi.string().valid('conventional', 'rounds'),
    roundsQuantity: Joi.number(),
    restBetweenExercises: Joi.number().min(0).allow(null),
    restBetweenRounds: Joi.number().min(0).allow(null),
});

const requiredFields = ['name', 'type', 'days'];

const schemaToUpdate = Joi.object({
    _id: Joi.string(),
    userId: Joi.string(),
    baseId: Joi.string(),
    name: Joi.string().max(250),
    goal: Joi.string().allow('').max(250),
    description: Joi.string().allow('').max(5000),
    type: Joi.string().valid('daily', 'cyclical'),
    days: Joi.array().items(routineDaySchema),
    modalities: Joi.array().items(staticValidationSchema(true)),
    ...metadataSchema,
    ...timemstampSchema,
});

const schemaToCreate = schemaToUpdate.fork(requiredFields, field => field.required());

export const routineValidationSchema = (forCreation: boolean) => forCreation ? schemaToCreate : schemaToUpdate;

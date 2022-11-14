import Joi from "joi";
import {Routine} from "./routine.interface";
import {checkExists, checkExistsInSystem, checkExistsInUserOrSystem} from "@consus/node-core";
import {RoutineModel} from "./routine.model";
import {metadataSchema, timemstampSchema} from "@consus/node-core";
import {exerciseValidationSchema} from "../exercise/exercise.validation";
import {staticValidationSchema} from "../static/static.validation";

const requiredFields = [];

export const checkRoutineExists = checkExistsInUserOrSystem(RoutineModel, 'name');
export const checkSystemRoutineExists = checkExistsInSystem(RoutineModel, 'name');

const exerciseSetSchema = Joi.object({
    quantity: Joi.string().max(10),
    type: Joi.string().valid('time', 'quantity', 'min-max', 'failure'),
})

const routineExerciseSchema = Joi.object({
    base: exerciseValidationSchema(true),
    sets: Joi.array().items(exerciseSetSchema),
    description: Joi.string().max(1000),
})

const exerciseGroupSchema = Joi.object({
    type: Joi.string().valid('normal', 'superset'),
    exercises: Joi.array().items(routineExerciseSchema),
    rest: Joi.number(),
});

const routineDaySchema = Joi.object({
    description: Joi.string().max(5000),
    exerciseGroups: Joi.array().items(exerciseGroupSchema),
    requiredEquipments: staticValidationSchema(true),
    rest: Joi.object({
        time: Joi.number(),
        description: Joi.string().max(1000)
    }),
    serieType: Joi.string().valid('conventional', 'rounds'),
});



const schemaToUpdate = Joi.object({
    _id: Joi.string(),
    baseId: Joi.string(),
    name: Joi.string().max(250),
    goal: Joi.string().max(250),
    description: Joi.string().max(5000),
    type: Joi.string().valid('daily', 'cyclical'),
    days: Joi.array().items(routineDaySchema),
    ...metadataSchema,
    ...timemstampSchema,
});

const schemaToCreate = schemaToUpdate.fork(requiredFields, field => field.required());

export const routineValidationSchema = (forCreation: boolean) => forCreation ? schemaToCreate : schemaToUpdate;

import Joi from "joi";
import {ExerciseModel} from "./exercise.model";
import {checkExistsInSystem, checkExistsInUserOrSystem, metadataSchema, timemstampSchema} from "@consus/node-core";

export const checkExerciseExists = checkExistsInUserOrSystem(ExerciseModel, 'name');
export const checkSystemExerciseExists = checkExistsInSystem(ExerciseModel, 'name');

const requiredFields = ['name', 'group'];

const muscleValidation = Joi.object({
    id: Joi.string(),
    name: Joi.string().max(250).required()
});

const groupValidation = Joi.object({
    id: Joi.string(),
    name: Joi.string().max(250).required()
});

const imageValidation = Joi.object({
    id: Joi.string(),
    url: Joi.string().max(5000),
    storedUrl: Joi.string().max(5000),
});

const staticValidation = Joi.object({
    id: Joi.string(),
    name: Joi.string().max(250).required()
});

const schemaToUpdate = Joi.object({
    id: Joi.string(),
    baseId: Joi.string(),
    userId: Joi.string(),
    name: Joi.string().max(250),
    group: groupValidation,
    mainMuscle: muscleValidation,
    secondaryMuscles: Joi.array().items(muscleValidation),
    images: Joi.array().items(imageValidation),
    description: Joi.string().max(5000),
    observations: Joi.array().items(Joi.string().max(1000)),
    videos: Joi.array().items(Joi.string().max(5000)),
    howTo: Joi.object({
       shouldDo: Joi.array().items(Joi.string().max(1000)),
       shouldNotDo: Joi.array().items(Joi.string().max(1000)),
    }),
    tags: Joi.array().items(staticValidation),
    ...metadataSchema,
    ...timemstampSchema,
});

const schemaToCreate = schemaToUpdate.fork(requiredFields, field => field.required());

export const exerciseValidationSchema = (forCreation: boolean) => forCreation ? schemaToCreate : schemaToUpdate;

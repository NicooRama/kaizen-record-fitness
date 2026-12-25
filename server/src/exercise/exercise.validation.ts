import Joi from "joi";
import {ExerciseModel} from "./exercise.model";
import {checkExistsInSystem, checkExistsInUserOrSystem, metadataSchema, timemstampSchema} from "@consus/node-core";
import {isImageUrlToUpload} from "./exercise.media";
import {invalidRemoteUrl} from "../shared/remoteImage";

export const checkExerciseExists = checkExistsInUserOrSystem(ExerciseModel, 'name');
export const checkSystemExerciseExists = checkExistsInSystem(ExerciseModel, 'name');

const requiredFields = ['name'];

/* Los archivos no viajan acá: se suben antes con `POST /exercises/media`, que devuelve el `storedUrl`. */
const mediaValidation = Joi.object({
    _id: Joi.string(),
    url: Joi.string().max(5000).uri({scheme: ['http', 'https']}).allow(''),
    storedUrl: Joi.string().max(5000).uri({scheme: ['http', 'https']}),
});

/* Una imagen por URL la descarga el server al guardar: de cualquier sitio, pero solo IPs públicas (ver `shared/remoteImage.ts`). */
const imageValidation = mediaValidation.custom((image, helpers) => {
    const reason = isImageUrlToUpload(image) && invalidRemoteUrl(image.url);
    return reason ? helpers.message({custom: reason}) : image;
});

/* Un video por URL (YouTube, Vimeo) solo se embebe, no se descarga. */
const videoValidation = mediaValidation;

const staticValidation = Joi.object({
    _id: Joi.string(),
    name: Joi.string().max(250).required(),
    type: Joi.object({
        _id: Joi.string(),
        name: Joi.string(),
        description: Joi.string().allow(''),
        accessor: Joi.string(),
    }),
    ...metadataSchema,
    ...timemstampSchema,
});

const schemaToUpdate = Joi.object({
    _id: Joi.string(),
    baseId: Joi.string(),
    userId: Joi.string().allow(null),
    name: Joi.string().max(250),
    group: staticValidation.allow(null),
    mainMuscle: staticValidation.allow(null),
    secondaryMuscles: Joi.array().items(staticValidation),
    images: Joi.array().items(imageValidation),
    description: Joi.string().allow('').max(5000),
    observations: Joi.array().items(Joi.string().max(1000)),
    steps: Joi.array().items(Joi.string().max(1000)),
    videos: Joi.array().items(videoValidation),
    howTo: Joi.object({
        _id: Joi.string(),
       shouldDo: Joi.array().items(Joi.string().max(1000)),
       shouldNotDo: Joi.array().items(Joi.string().max(1000)),
    }),
    plans: Joi.array().items(staticValidation),
    action: staticValidation.allow(null),
    requiredEquipments: Joi.array().items(staticValidation),
    modalities: Joi.array().items(staticValidation),
    tags: Joi.array().items(staticValidation),
    ...metadataSchema,
    ...timemstampSchema,
});

const schemaToCreate = schemaToUpdate.fork(requiredFields, field => field.required());

export const exerciseValidationSchema = (forCreation: boolean) => forCreation ? schemaToCreate : schemaToUpdate;

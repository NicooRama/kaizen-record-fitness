import {Router} from "express";
import {validateBody, validateOwnership, validateOwnershipOrSystem} from "@consus/node-core";
import {parseQueryParams} from "@consus/node-core";
import {ApiController, apiLogging} from "@consus/node-core";
import {ExerciseModel} from "./exercise.model";
import {checkExerciseExists, exerciseValidationSchema} from "./exercise.validation";
import {exerciseMessages} from "./exercise.messages";
import {logger} from "../core/logger";
import {addUserIdToQuery, addUserToBody, validateToken} from "../shared/user.middlewares";
import {uploadImages} from "./exercise.middleware";

export const exerciseRouter = Router();

const exerciseController = ApiController(ExerciseModel, {
    created: exerciseMessages.SAVE_SUCCESSFULLY,
    updated: exerciseMessages.UPDATED_SUCCESSFULLY,
    removed: exerciseMessages.REMOVED_SUCCESSFULLY,
    notFound: exerciseMessages.NOT_FOUND,
}, apiLogging(logger, 'Exercise'));

exerciseRouter.use(validateToken);

exerciseRouter.get('/:id', [
    parseQueryParams,
    // validateOwnershipOrSystem(ExerciseModel)
], exerciseController.find);

//TODO: corregir para q muestro los del usuario o los del sistema
exerciseRouter.get('', [
    parseQueryParams,
    // addUserIdToQuery
], exerciseController.all);

exerciseRouter.post('', [
    validateBody(exerciseValidationSchema(true)),
    addUserToBody,
    checkExerciseExists,
    uploadImages,
], exerciseController.create);

exerciseRouter.patch('/:id', [
    validateBody(exerciseValidationSchema(false)),
    // validateOwnership(ExerciseModel),
    //TODO: descomentar luego de la edicion masiva
    // addUserToBody,
    checkExerciseExists,
    uploadImages,
], exerciseController.update);

exerciseRouter.delete('/:id', [
    // validateOwnership(ExerciseModel)
], exerciseController.remove);

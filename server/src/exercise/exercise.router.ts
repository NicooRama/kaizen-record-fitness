import {Router} from "express";
import {
    ApiController,
    apiLogging,
    parseQueryParams,
    validateBody,
    validateOwnership,
    validateOwnershipOrSystem
} from "@consus/node-core";
import {ExerciseModel} from "./exercise.model";
import {checkExerciseExists, exerciseValidationSchema} from "./exercise.validation";
import {exerciseMessages} from "./exercise.messages";
import {logger} from "../core/logger";
import {addUserIdToQuery, addUserToBody, validateToken} from "../shared/user.middlewares";
import {uploadImages, uploadVideos} from "./exercise.middleware";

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
    validateOwnershipOrSystem(ExerciseModel)
], exerciseController.find);

exerciseRouter.get('', [
    parseQueryParams,
    addUserIdToQuery
], exerciseController.allOfUser);

exerciseRouter.post('', [
    validateBody(exerciseValidationSchema(true)),
    addUserToBody,
    checkExerciseExists,
    uploadImages,
    uploadVideos
], exerciseController.create);

exerciseRouter.patch('/:id', [
    validateBody(exerciseValidationSchema(false)),
    validateOwnership(ExerciseModel),
    addUserToBody,
    checkExerciseExists,
    uploadImages,
    uploadVideos
], exerciseController.update);

exerciseRouter.delete('/:id', [
    validateOwnership(ExerciseModel)
], exerciseController.remove);

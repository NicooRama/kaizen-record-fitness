import {Router} from "express";
import {ApiController, apiLogging, parseQueryParams, validateBody, validateOwnership} from "@consus/node-core";
import {TrainingModel} from "./training.model";
import {checkTrainingExists, trainingDaySchema, trainingValidationSchema} from "./training.validation";
import {trainingMessages} from "./training.messages";
import {logger} from "../core/logger";
import {addUserIdToQuery, addUserToBody, validateToken} from "../shared/user.middlewares";
import {TrainingController} from "./training.controller";
import { addUpdatedAtToBody } from "../exercise/exercise.middleware";
export const trainingRouter = Router();

const trainingController = ApiController(TrainingModel, {
    created: trainingMessages.SAVE_SUCCESSFULLY,
    updated: trainingMessages.UPDATED_SUCCESSFULLY,
    removed: trainingMessages.REMOVED_SUCCESSFULLY,
    notFound: trainingMessages.NOT_FOUND,
}, apiLogging(logger, 'Training'));

trainingRouter.use(validateToken);

trainingRouter.get(`/exercises/:baseId`,[],TrainingController.findTrainingExerciseHistory);

trainingRouter.get('/:id', [
    parseQueryParams,
    validateOwnership(TrainingModel),
], trainingController.find);

trainingRouter.get('', [
    parseQueryParams,
    addUserIdToQuery,
], trainingController.all);

trainingRouter.post('', [
    validateBody(trainingValidationSchema(true)),
    addUserToBody,
    checkTrainingExists,
], trainingController.create);

trainingRouter.patch('/:id', [
    validateBody(trainingValidationSchema(false)),
    validateOwnership(TrainingModel),
    addUserToBody,
    addUpdatedAtToBody,
    checkTrainingExists,
], trainingController.update);

trainingRouter.patch('/:id/days/:dayIndex', [
    validateBody(trainingDaySchema),
    validateOwnership(TrainingModel),
], TrainingController.updateDay);

trainingRouter.delete('/:id', [
    validateOwnership(TrainingModel)
], trainingController.remove);

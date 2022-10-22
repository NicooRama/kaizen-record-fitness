import {Router} from "express";
import {validateBody} from "@consus/node-core";
import {parseQueryParams} from "@consus/node-core";
import {ApiController, apiLogging} from "@consus/node-core";
import {TrainingModel} from "./training.model";
import {trainingValidationSchema} from "./training.validation";
import {trainingMessages} from "./training.messages";
import {logger} from "../core/logger";

export const trainingRouter = Router();

const trainingController = ApiController(TrainingModel, {
    created: trainingMessages.SAVE_SUCCESSFULLY,
    updated: trainingMessages.UPDATED_SUCCESSFULLY,
    removed: trainingMessages.REMOVED_SUCCESSFULLY,
    notFound: trainingMessages.NOT_FOUND,
}, apiLogging(logger, 'Training'));

trainingRouter.post('', [validateBody(trainingValidationSchema(true))], trainingController.create);
trainingRouter.get('', [parseQueryParams], trainingController.all);
trainingRouter.get('/:id', [parseQueryParams], trainingController.find);
trainingRouter.patch('/:id', [validateBody(trainingValidationSchema(false))], trainingController.update);
trainingRouter.delete('/:id', [], trainingController.remove);

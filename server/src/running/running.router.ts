import {Router} from "express";
import {validateBody, validateOwnership} from "@consus/node-core";
import {parseQueryParams} from "@consus/node-core";
import {ApiController, apiLogging} from "@consus/node-core";
import {RunningModel} from "./running.model";
import {runningValidationSchema} from "./running.validation";
import {runningMessages} from "./running.messages";
import {logger} from "../core/logger";
import {addUserIdToQuery, addUserToBody, validateToken} from "../shared/user.middlewares";

export const runningRouter = Router();

runningRouter.use(validateToken);

const runningController = ApiController(RunningModel, {
    created: runningMessages.SAVE_SUCCESSFULLY,
    updated: runningMessages.UPDATED_SUCCESSFULLY,
    removed: runningMessages.REMOVED_SUCCESSFULLY,
    notFound: runningMessages.NOT_FOUND,
}, apiLogging(logger, 'Running'));

runningRouter.post('', [
    validateBody(runningValidationSchema(true)),
    addUserToBody,
], runningController.create);
runningRouter.get('', [parseQueryParams, addUserIdToQuery], runningController.all);
runningRouter.get('/:id', [parseQueryParams, validateOwnership(RunningModel)], runningController.find);
runningRouter.patch('/:id', [validateBody(runningValidationSchema(false)), validateOwnership(RunningModel), addUserToBody], runningController.update);
runningRouter.delete('/:id', [validateOwnership(RunningModel)], runningController.remove);

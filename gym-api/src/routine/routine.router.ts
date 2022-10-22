import {Router} from "express";
import {validateBody} from "@consus/node-core";
import {parseQueryParams} from "@consus/node-core";
import {ApiController, apiLogging} from "@consus/node-core";
import {RoutineModel} from "./routine.model";
import {routineValidationSchema} from "./routine.validation";
import {routineMessages} from "./routine.messages";
import {logger} from "../core/logger";

export const routineRouter = Router();

const routineController = ApiController(RoutineModel, {
    created: routineMessages.SAVE_SUCCESSFULLY,
    updated: routineMessages.UPDATED_SUCCESSFULLY,
    removed: routineMessages.REMOVED_SUCCESSFULLY,
    notFound: routineMessages.NOT_FOUND,
}, apiLogging(logger, 'Routine'));

routineRouter.post('', [validateBody(routineValidationSchema(true))], routineController.create);
routineRouter.get('', [parseQueryParams], routineController.all);
routineRouter.get('/:id', [parseQueryParams], routineController.find);
routineRouter.patch('/:id', [validateBody(routineValidationSchema(false))], routineController.update);
routineRouter.delete('/:id', [], routineController.remove);

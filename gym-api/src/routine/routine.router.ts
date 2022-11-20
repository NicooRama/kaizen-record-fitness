import {Router} from "express";
import {
    ApiController,
    apiLogging,
    parseQueryParams,
    validateBody,
    validateOwnership,
    validateOwnershipOrSystem
} from "@consus/node-core";
import {RoutineModel} from "./routine.model";
import {checkRoutineExists, routineValidationSchema} from "./routine.validation";
import {routineMessages} from "./routine.messages";
import {logger} from "../core/logger";
import {addUserIdToQuery, addUserToBody, validateToken} from "../shared/user.middlewares";
import {calculateRequiredEquipment} from "./routine.middleware";

export const routineRouter = Router();

const routineController = ApiController(RoutineModel, {
    created: routineMessages.SAVE_SUCCESSFULLY,
    updated: routineMessages.UPDATED_SUCCESSFULLY,
    removed: routineMessages.REMOVED_SUCCESSFULLY,
    notFound: routineMessages.NOT_FOUND,
}, apiLogging(logger, 'Routine'));

routineRouter.use(validateToken);

routineRouter.get('/:id', [
    parseQueryParams,
    validateOwnershipOrSystem(RoutineModel),
], routineController.find);

routineRouter.get('', [
    parseQueryParams,
    addUserIdToQuery
], routineController.allOfUser);

routineRouter.post('', [
    validateBody(routineValidationSchema(true)),
    addUserToBody,
    calculateRequiredEquipment,
    checkRoutineExists,
], routineController.create);

routineRouter.patch('/:id', [
    validateBody(routineValidationSchema(false)),
    validateOwnership(RoutineModel),
    addUserToBody,
    calculateRequiredEquipment,
    checkRoutineExists,
], routineController.update);

routineRouter.delete('/:id', [validateOwnership(RoutineModel)], routineController.remove);

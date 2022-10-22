import {Router} from "express";
import {validateBody} from "@consus/node-core";
import {parseQueryParams} from "@consus/node-core";
import {ApiController, apiLogging} from "@consus/node-core";
import {EquipmentModel} from "./equipment.model";
import {equipmentValidationSchema} from "./equipment.validation";
import {equipmentMessages} from "./equipment.messages";
import {logger} from "../core/logger";

export const equipmentRouter = Router();

const equipmentController = ApiController(EquipmentModel, {
    created: equipmentMessages.SAVE_SUCCESSFULLY,
    updated: equipmentMessages.UPDATED_SUCCESSFULLY,
    removed: equipmentMessages.REMOVED_SUCCESSFULLY,
    notFound: equipmentMessages.NOT_FOUND,
}, apiLogging(logger, 'Equipment'));

equipmentRouter.post('', [validateBody(equipmentValidationSchema(true))], equipmentController.create);
equipmentRouter.get('', [parseQueryParams], equipmentController.all);
equipmentRouter.get('/:id', [parseQueryParams], equipmentController.find);
equipmentRouter.patch('/:id', [validateBody(equipmentValidationSchema(false))], equipmentController.update);
equipmentRouter.delete('/:id', [], equipmentController.remove);

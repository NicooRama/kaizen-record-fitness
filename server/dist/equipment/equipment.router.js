"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.equipmentRouter = void 0;
const express_1 = require("express");
const node_core_1 = require("@consus/node-core");
const node_core_2 = require("@consus/node-core");
const node_core_3 = require("@consus/node-core");
const equipment_model_1 = require("./equipment.model");
const equipment_validation_1 = require("./equipment.validation");
const equipment_messages_1 = require("./equipment.messages");
const logger_1 = require("../core/logger");
exports.equipmentRouter = (0, express_1.Router)();
const equipmentController = (0, node_core_3.ApiController)(equipment_model_1.EquipmentModel, {
    created: equipment_messages_1.equipmentMessages.SAVE_SUCCESSFULLY,
    updated: equipment_messages_1.equipmentMessages.UPDATED_SUCCESSFULLY,
    removed: equipment_messages_1.equipmentMessages.REMOVED_SUCCESSFULLY,
    notFound: equipment_messages_1.equipmentMessages.NOT_FOUND,
}, (0, node_core_3.apiLogging)(logger_1.logger, 'Equipment'));
exports.equipmentRouter.post('', [(0, node_core_1.validateBody)((0, equipment_validation_1.equipmentValidationSchema)(true))], equipmentController.create);
exports.equipmentRouter.get('', [node_core_2.parseQueryParams], equipmentController.all);
exports.equipmentRouter.get('/:id', [node_core_2.parseQueryParams], equipmentController.find);
exports.equipmentRouter.patch('/:id', [(0, node_core_1.validateBody)((0, equipment_validation_1.equipmentValidationSchema)(false))], equipmentController.update);
exports.equipmentRouter.delete('/:id', [], equipmentController.remove);
//# sourceMappingURL=equipment.router.js.map
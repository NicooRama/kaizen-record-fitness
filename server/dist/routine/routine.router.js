"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.routineRouter = void 0;
const express_1 = require("express");
const node_core_1 = require("@consus/node-core");
const routine_model_1 = require("./routine.model");
const routine_validation_1 = require("./routine.validation");
const routine_messages_1 = require("./routine.messages");
const logger_1 = require("../core/logger");
const user_middlewares_1 = require("../shared/user.middlewares");
const routine_middleware_1 = require("./routine.middleware");
exports.routineRouter = (0, express_1.Router)();
const routineController = (0, node_core_1.ApiController)(routine_model_1.RoutineModel, {
    created: routine_messages_1.routineMessages.SAVE_SUCCESSFULLY,
    updated: routine_messages_1.routineMessages.UPDATED_SUCCESSFULLY,
    removed: routine_messages_1.routineMessages.REMOVED_SUCCESSFULLY,
    notFound: routine_messages_1.routineMessages.NOT_FOUND,
}, (0, node_core_1.apiLogging)(logger_1.logger, 'Routine'));
exports.routineRouter.use(user_middlewares_1.validateToken);
exports.routineRouter.get('/:id', [
    node_core_1.parseQueryParams,
    (0, node_core_1.validateOwnershipOrSystem)(routine_model_1.RoutineModel),
], routineController.find);
exports.routineRouter.get('', [
    node_core_1.parseQueryParams,
    user_middlewares_1.addUserIdToQuery
], routineController.allOfUser);
exports.routineRouter.post('', [
    (0, node_core_1.validateBody)((0, routine_validation_1.routineValidationSchema)(true)),
    user_middlewares_1.addUserToBody,
    routine_middleware_1.calculateRequiredEquipment,
    routine_validation_1.checkRoutineExists,
], routineController.create);
exports.routineRouter.patch('/:id', [
    (0, node_core_1.validateBody)((0, routine_validation_1.routineValidationSchema)(false)),
    (0, node_core_1.validateOwnership)(routine_model_1.RoutineModel),
    user_middlewares_1.addUserToBody,
    routine_middleware_1.calculateRequiredEquipment,
    routine_validation_1.checkRoutineExists,
], routineController.update);
exports.routineRouter.delete('/:id', [(0, node_core_1.validateOwnership)(routine_model_1.RoutineModel)], routineController.remove);
//# sourceMappingURL=routine.router.js.map
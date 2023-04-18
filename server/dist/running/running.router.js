"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runningRouter = void 0;
const express_1 = require("express");
const node_core_1 = require("@consus/node-core");
const node_core_2 = require("@consus/node-core");
const node_core_3 = require("@consus/node-core");
const running_model_1 = require("./running.model");
const running_validation_1 = require("./running.validation");
const running_messages_1 = require("./running.messages");
const logger_1 = require("../core/logger");
const user_middlewares_1 = require("../shared/user.middlewares");
exports.runningRouter = (0, express_1.Router)();
exports.runningRouter.use(user_middlewares_1.validateToken);
const runningController = (0, node_core_3.ApiController)(running_model_1.RunningModel, {
    created: running_messages_1.runningMessages.SAVE_SUCCESSFULLY,
    updated: running_messages_1.runningMessages.UPDATED_SUCCESSFULLY,
    removed: running_messages_1.runningMessages.REMOVED_SUCCESSFULLY,
    notFound: running_messages_1.runningMessages.NOT_FOUND,
}, (0, node_core_3.apiLogging)(logger_1.logger, 'Running'));
exports.runningRouter.post('', [
    (0, node_core_1.validateBody)((0, running_validation_1.runningValidationSchema)(true)),
    user_middlewares_1.addUserToBody,
], runningController.create);
exports.runningRouter.get('', [node_core_2.parseQueryParams, user_middlewares_1.addUserIdToQuery], runningController.all);
exports.runningRouter.get('/:id', [node_core_2.parseQueryParams, (0, node_core_1.validateOwnership)(running_model_1.RunningModel)], runningController.find);
exports.runningRouter.patch('/:id', [(0, node_core_1.validateBody)((0, running_validation_1.runningValidationSchema)(false)), (0, node_core_1.validateOwnership)(running_model_1.RunningModel), user_middlewares_1.addUserToBody], runningController.update);
exports.runningRouter.delete('/:id', [(0, node_core_1.validateOwnership)(running_model_1.RunningModel)], runningController.remove);
//# sourceMappingURL=running.router.js.map
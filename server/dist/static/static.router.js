"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.staticRouter = void 0;
const static_model_1 = require("./static.model");
const node_core_1 = require("@consus/node-core");
const node_core_2 = require("@consus/node-core");
const node_core_3 = require("@consus/node-core");
const static_validation_1 = require("./static.validation");
const express_1 = require("express");
const user_middlewares_1 = require("../shared/user.middlewares");
const static_messages_1 = require("./static.messages");
const logger_1 = require("../core/logger");
exports.staticRouter = (0, express_1.Router)();
const staticController = (0, node_core_1.ApiController)(static_model_1.StaticModel, {
    created: static_messages_1.staticMessages.STATIC_SAVE_SUCCESSFULLY,
    updated: static_messages_1.staticMessages.STATIC_UPDATED_SUCCESSFULLY,
    removed: static_messages_1.staticMessages.STATIC_REMOVED_SUCCESSFULLY,
    notFound: static_messages_1.staticMessages.STATIC_NOT_FOUND,
}, (0, node_core_1.apiLogging)(logger_1.logger, 'Static'));
//TODO: misma logica que en foods para que el usuario pueda tener sus propias comidas
exports.staticRouter.post('', [
    user_middlewares_1.apiKeyValidator,
    (0, node_core_3.validateBody)((0, static_validation_1.staticValidationSchema)(true)),
    static_validation_1.checkStaticExists
], staticController.create);
exports.staticRouter.get('', [node_core_2.parseQueryParams], staticController.all);
exports.staticRouter.get('/:id', [node_core_2.parseQueryParams], staticController.find);
exports.staticRouter.patch('/:id', [user_middlewares_1.apiKeyValidator, (0, node_core_3.validateBody)((0, static_validation_1.staticValidationSchema)(false)), static_validation_1.checkStaticExists], staticController.update);
exports.staticRouter.delete('/:id', [user_middlewares_1.apiKeyValidator], staticController.remove);
//# sourceMappingURL=static.router.js.map
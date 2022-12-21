"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.staticTypeRouter = void 0;
const express_1 = require("express");
const node_core_1 = require("@consus/node-core");
const staticType_validation_1 = require("./staticType.validation");
const node_core_2 = require("@consus/node-core");
const node_core_3 = require("@consus/node-core");
const staticType_model_1 = require("./staticType.model");
const user_middlewares_1 = require("../shared/user.middlewares");
const staticType_messages_1 = require("./staticType.messages");
const logger_1 = require("../core/logger");
const staticType_controller_1 = require("./staticType.controller");
exports.staticTypeRouter = (0, express_1.Router)();
const staticTypeController = (0, node_core_3.ApiController)(staticType_model_1.StaticTypeModel, {
    created: staticType_messages_1.staticTypeMessages.STATIC_TYPE_SAVE_SUCCESSFULLY,
    updated: staticType_messages_1.staticTypeMessages.STATIC_TYPE_UPDATED_SUCCESSFULLY,
    removed: staticType_messages_1.staticTypeMessages.STATIC_TYPE_REMOVED_SUCCESSFULLY,
    notFound: staticType_messages_1.staticTypeMessages.STATIC_TYPE_NOT_FOUND,
}, (0, node_core_1.apiLogging)(logger_1.logger, 'Static Type'));
exports.staticTypeRouter.post('', [
    user_middlewares_1.apiKeyValidator,
    (0, node_core_1.validateBody)((0, staticType_validation_1.staticTypeValidationSchema)(true)),
    staticType_validation_1.validateUniqueStaticTypeAccessor,
    staticType_validation_1.checkStaticTypeNameExists
], staticTypeController.create);
exports.staticTypeRouter.get('', [node_core_2.parseQueryParams], staticTypeController.all);
exports.staticTypeRouter.get('/:id', [node_core_2.parseQueryParams], staticType_controller_1.find);
exports.staticTypeRouter.patch('/:id', [
    user_middlewares_1.apiKeyValidator,
    (0, node_core_1.validateBody)((0, staticType_validation_1.staticTypeValidationSchema)(false)),
    staticType_validation_1.validateUniqueStaticTypeAccessor,
    staticType_validation_1.checkStaticTypeNameExists
], staticTypeController.update);
exports.staticTypeRouter.delete('/:id', [user_middlewares_1.apiKeyValidator,], staticTypeController.remove);
//# sourceMappingURL=staticType.router.js.map
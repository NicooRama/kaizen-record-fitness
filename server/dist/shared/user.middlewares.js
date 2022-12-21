"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiKeyValidator = exports.addUserIdToQuery = exports.addUserToBody = exports.validateToken = void 0;
const node_core_1 = require("@consus/node-core");
const config_1 = require("../core/config");
exports.validateToken = (0, node_core_1.validateToken)(config_1.config.jwtSecret);
exports.addUserToBody = (0, node_core_1.addUserToBody)();
exports.addUserIdToQuery = (0, node_core_1.addUserIdToQuery)();
exports.apiKeyValidator = (0, node_core_1.apiKeyValidator)(config_1.config.apiKey);
//# sourceMappingURL=user.middlewares.js.map
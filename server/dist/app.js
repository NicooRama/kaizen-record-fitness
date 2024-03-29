"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.server = exports.app = void 0;
const express_1 = __importDefault(require("express"));
const compression_1 = __importDefault(require("compression"));
const body_parser_1 = __importDefault(require("body-parser"));
const mongo_1 = require("./core/mongo");
const cors_1 = __importDefault(require("cors"));
const config_1 = require("./core/config");
const logger_1 = require("./core/logger");
const node_core_1 = require("@consus/node-core");
const node_core_2 = require("@consus/node-core");
const error_middleware_1 = require("./core/error.middleware");
const static_router_1 = require("./static/static.router");
const staticType_router_1 = require("./static/staticType.router");
const exercise_router_1 = require("./exercise/exercise.router");
const routine_router_1 = require("./routine/routine.router");
const training_router_1 = require("./training/training.router");
const path_1 = __importDefault(require("path"));
const running_router_1 = require("./running/running.router");
exports.app = (0, express_1.default)();
(0, mongo_1.connectToMongo)();
const baseUrl = '/fitness';
const apiBaseUrl = `${baseUrl}/api`;
exports.app.use(node_core_1.logId);
exports.app.use((0, cors_1.default)({ credentials: true, origin: true, exposedHeaders: 'X-Total-Count' }));
exports.app.use((0, compression_1.default)());
exports.app.use(body_parser_1.default.urlencoded({ extended: false }));
exports.app.use(body_parser_1.default.json({ limit: '50mb' }));
exports.app.use(`${apiBaseUrl}/exercises`, exercise_router_1.exerciseRouter);
exports.app.use(`${apiBaseUrl}/routines`, routine_router_1.routineRouter);
exports.app.use(`${apiBaseUrl}/trainings`, training_router_1.trainingRouter);
exports.app.use(`${apiBaseUrl}/runnings`, running_router_1.runningRouter);
exports.app.use(`${apiBaseUrl}/statics`, static_router_1.staticRouter);
exports.app.use(`${apiBaseUrl}/static-types`, staticType_router_1.staticTypeRouter);
exports.app.get(`${apiBaseUrl}/api/health`, (_, res) => {
    res.json({ status: "UP" });
});
exports.app.use(express_1.default.static(path_1.default.join(__dirname, '../../client/build')));
exports.app.use(baseUrl, express_1.default.static(path_1.default.join(__dirname, '../../client/build')));
exports.app.get(`**`, (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../../client/build/index.html'));
});
exports.app.use((0, node_core_2.createErrorHandlerMiddleware)(logger_1.logger));
exports.app.use((0, error_middleware_1.createGymErrorHandler)(logger_1.logger));
(0, node_core_1.uncaughtExceptionHandler)(logger_1.logger);
exports.server = exports.app.listen(config_1.config.port, () => {
    logger_1.logger.info(`App listening in port: ${config_1.config.port}`, {
        action: 'SERVER_START',
        result: node_core_1.Result.SUCCESS,
        params: {
            mode: process.env.NODE_ENV || 'development',
        }
    });
});
//# sourceMappingURL=app.js.map
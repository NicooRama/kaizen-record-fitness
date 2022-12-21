"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectToMongo = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const config_1 = require("./config");
const logger_1 = require("./logger");
const node_core_1 = require("@consus/node-core");
const START_DB_ACTION = 'START_DB';
const connectToMongo = () => {
    logger_1.logger.info('Starting database connection...', { action: START_DB_ACTION, result: node_core_1.Result.IN_PROGRESS });
    mongoose_1.default.connect(config_1.config.mongoUri, { useNewUrlParser: true, useFindAndModify: false, useUnifiedTopology: true }, (error) => {
        if (!error) {
            logger_1.logger.info('Database connection started...', { action: START_DB_ACTION, result: node_core_1.Result.SUCCESS });
        }
        else {
            logger_1.logger.error('Error ocurred on mongo connection', { error });
        }
    });
};
exports.connectToMongo = connectToMongo;
//# sourceMappingURL=mongo.js.map
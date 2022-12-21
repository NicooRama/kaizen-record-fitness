"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAgentWithApiKey = exports.createLoggedAgent = exports.createAgent = exports.closeAll = void 0;
const app_1 = require("../app");
const mongoose_1 = __importDefault(require("mongoose"));
const supertest_1 = __importDefault(require("supertest"));
const jwt = __importStar(require("jsonwebtoken"));
const config_1 = require("../core/config");
const closeAll = () => __awaiter(void 0, void 0, void 0, function* () {
    yield mongoose_1.default.disconnect();
    yield app_1.server.close();
});
exports.closeAll = closeAll;
const createAgent = () => supertest_1.default.agent(app_1.app);
exports.createAgent = createAgent;
const createLoggedAgent = ({ userId, username }) => {
    const agent = supertest_1.default.agent(app_1.app);
    const token = jwt.sign({ _id: userId, username }, config_1.config.jwtSecret);
    agent.set('Authorization', `Bearer ${token}`);
    return agent;
};
exports.createLoggedAgent = createLoggedAgent;
const createAgentWithApiKey = () => {
    const agent = supertest_1.default.agent(app_1.app);
    agent.set('x-api-key', config_1.config.apiKey);
    return agent;
};
exports.createAgentWithApiKey = createAgentWithApiKey;
//# sourceMappingURL=appUtils.js.map
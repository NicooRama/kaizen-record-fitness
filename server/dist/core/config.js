"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
exports.config = {
    port: process.env.PORT,
    mongoUri: process.env.MONGO_URI,
    logPath: process.env.LOG_PATH,
    jwtSecret: process.env.JWT_SECRET,
    storageApi: {
        url: process.env.STORAGE_API_URL,
        apiKey: process.env.STORAGE_API_KEY,
    },
    apiKey: process.env.X_API_KEY,
};
//# sourceMappingURL=config.js.map
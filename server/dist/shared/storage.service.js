"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.storageService = void 0;
const axios_1 = __importDefault(require("axios"));
const config_1 = require("../core/config");
const instance = axios_1.default.create({
    baseURL: config_1.config.storageApi.url,
    headers: { 'x-api-key': config_1.config.storageApi.apiKey },
});
const createFolder = (name, path) => {
    return instance.post('/api/storage/folders', { name, path });
};
const uploadFileByUrl = (name, url, path) => {
    return instance.post('/api/storage/files', { name, url, path });
};
const uploadFileByBase64 = (name, data, path) => {
    return instance.post('/api/storage/files/base64', { name, data, path });
};
const uploadExerciseImageByBase64 = (foodId, data) => {
    return uploadFileByBase64(foodId, data, "Fitness/Exercises");
};
const uploadExerciseImageByUrl = (foodId, url) => {
    return uploadFileByUrl(foodId, url, "Fitness/Exercises");
};
exports.storageService = {
    createFolder,
    uploadExerciseImageByBase64,
    uploadExerciseImageByUrl,
};
//# sourceMappingURL=storage.service.js.map
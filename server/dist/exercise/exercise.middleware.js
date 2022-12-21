"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.addBaseId = exports.uploadImages = void 0;
const mongoose_1 = require("mongoose");
const storage_service_1 = require("../shared/storage.service");
const logger_1 = require("../core/logger");
const isImageDefine = image => image.url || image.file;
const uploadImages = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    if (!req.body.images.some(isImageDefine)) {
        return next();
    }
    ;
    let _id = req.params.id;
    if (!_id) {
        _id = new mongoose_1.Types.ObjectId();
        req.body._id = _id;
    }
    const images = req.body.images.filter(isImageDefine);
    let lastIndex = 0;
    try {
        for (let i = 0; i < images.length; i++) {
            lastIndex = i;
            const image = images[i];
            image.storedUrl = yield uploadImage(_id, i, image.file || image.url, !!image.file);
        }
    }
    catch (error) {
        logger_1.logger.error('Error found on image upload', {
            req,
            error,
            params: {
                _id: req.body.id + lastIndex,
                url: (_a = images[lastIndex]) === null || _a === void 0 ? void 0 : _a.url,
                file: (_b = images[lastIndex]) === null || _b === void 0 ? void 0 : _b.file,
            }
        });
        // next(error);
    }
    next();
});
exports.uploadImages = uploadImages;
const uploadImage = (id, index, image, isFile) => __awaiter(void 0, void 0, void 0, function* () {
    const imageId = id + index;
    try {
        let response;
        if (isFile) {
            response = yield storage_service_1.storageService.uploadExerciseImageByBase64(imageId, image);
        }
        else {
            response = yield storage_service_1.storageService.uploadExerciseImageByUrl(imageId, image);
        }
        return response.data.previewLink;
    }
    catch (error) {
        throw error;
    }
    ;
});
const addBaseId = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const _id = req.params.id;
    if (!req.body.baseId) {
        req.body.baseId = _id;
    }
    next();
});
exports.addBaseId = addBaseId;
//# sourceMappingURL=exercise.middleware.js.map
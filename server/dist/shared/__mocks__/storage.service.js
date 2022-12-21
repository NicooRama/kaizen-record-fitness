"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.storageService = void 0;
const createFolder = (name, path) => {
    return Promise.resolve(({}));
};
const uploadFile = (name, url, path) => {
    return Promise.resolve(({ data: {
            previewLink: 'https://google.com'
        } }));
};
const uploadFoodImage = (foodId, url) => {
    return uploadFile(foodId, url, "Alimentary/Foods");
};
exports.storageService = {
    createFolder,
    uploadFile,
    uploadFoodImage,
};
//# sourceMappingURL=storage.service.js.map
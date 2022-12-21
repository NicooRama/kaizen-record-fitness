import axios from 'axios';
import {config} from "../core/config";

const instance = axios.create({
    baseURL: config.storageApi.url,
    headers: {'x-api-key': config.storageApi.apiKey},
});

const createFolder = (name: string, path: string) => {
    return instance.post('/api/storage/folders', {name, path});
};

const uploadFileByUrl = (name: string, url: string, path: string) => {
    return instance.post('/api/storage/files', {name, url, path});
}

const uploadFileByBase64 = (name: string, data: string, path: string) => {
    return instance.post('/api/storage/files/base64', {name, data, path});
}


const uploadExerciseImageByBase64 = (foodId: string, data: string) => {
    return uploadFileByBase64(foodId, data, "Fitness/Exercises");
}
const uploadExerciseImageByUrl = (foodId: string, url: string) => {
    return uploadFileByUrl(foodId, url, "Fitness/Exercises");
}

export const storageService = {
    createFolder,
    uploadExerciseImageByBase64,
    uploadExerciseImageByUrl,
};

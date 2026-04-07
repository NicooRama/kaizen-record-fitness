import axios, {AxiosResponse} from 'axios';
import {config} from "../core/config";

export type UploadMediaFileResponse = {
    name: string,
    key: string,
    previewLink?: string,
    link: string
}


const instance = axios.create({
    baseURL: config.storageApi.url,
    headers: {'x-api-key': config.storageApi.apiKey},
    timeout: 300000, // 5 minutes timeout for large uploads
});


// Configure axios defaults for large payloads (using any to bypass TypeScript limitations in older axios)
(instance.defaults as any).maxBodyLength = 500 * 1024 * 1024; // 500MB
(instance.defaults as any).maxContentLength = 500 * 1024 * 1024; // 500MB

const createFolder = (name: string, path: string) => {
    return instance.post('/api/storage/folders', {name, path});
};

const uploadFileByUrl = (name: string, url: string, path: string) => {
    return instance.post('/api/storage/files', {name, url, path});
}

const uploadFileByBase64 = (name: string, data: string, path: string) => {
    console.log("Uploading file by base64", `${instance.defaults.baseURL}/api/storage/files/base64`, name, path, data.substring(0, 20));
    return instance.post('/api/storage/files/base64', {name, data, path});
}


const uploadExerciseImageByBase64 = (imageId: string, data: string): Promise<AxiosResponse<UploadMediaFileResponse>> => {
    return uploadFileByBase64(imageId, data, "Fitness/Exercises");
}
const uploadExerciseImageByUrl = (imageId: string, url: string): Promise<AxiosResponse<UploadMediaFileResponse>> => {
    return uploadFileByUrl(imageId, url, "Fitness/Exercises");
}

export const storageService = {
    createFolder,
    uploadExerciseImageByBase64,
    uploadExerciseImageByUrl,
};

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

// Los videos llegan hasta 100 MB (ver `exercise.media.ts`): se deja margen para el multipart.
instance.defaults.maxBodyLength = 150 * 1024 * 1024;
instance.defaults.maxContentLength = 150 * 1024 * 1024;

const EXERCISES_FOLDER = "Fitness/Exercises";

const createFolder = (name: string, path: string) => {
    return instance.post('/api/storage/folders', {name, path});
};

const uploadFileByUrl = (name: string, url: string, path: string) => {
    return instance.post('/api/storage/files', {name, url, path});
}

/** Sube el archivo tal cual (multipart), sin pasarlo a base64. `name` lleva la extensión. */
const uploadFile = (name: string, buffer: Buffer, mimetype: string, path: string): Promise<AxiosResponse<UploadMediaFileResponse>> => {
    const form = new FormData();
    form.append('name', name);
    form.append('path', path);
    form.append('file', new Blob([buffer as Uint8Array<ArrayBuffer>], {type: mimetype}), name);
    return instance.post('/api/storage/media/upload', form);
}

const uploadExerciseMedia = (name: string, buffer: Buffer, mimetype: string): Promise<AxiosResponse<UploadMediaFileResponse>> => {
    return uploadFile(name, buffer, mimetype, EXERCISES_FOLDER);
}

const uploadExerciseImageByUrl = (imageId: string, url: string): Promise<AxiosResponse<UploadMediaFileResponse>> => {
    return uploadFileByUrl(imageId, url, EXERCISES_FOLDER);
}

export const storageService = {
    createFolder,
    uploadExerciseMedia,
    uploadExerciseImageByUrl,
};

import {randomUUID} from "crypto";
import {constants} from "http2";
import multer from "multer";
import {ApiError, LoggedRequest} from "@consus/node-core";
import {Response, NextFunction} from "express";
import {storageService} from "../shared/storage.service";
import {logger} from "../core/logger";
import {Media} from "./exercise.interface";
import {checkMediaFile, isImageUrlToUpload, MAX_MEDIA_BYTES, MEDIA_TYPES} from "./exercise.media";
import {MulterFile} from "../shared/multer.interface";

/* Cada archivo con un nombre propio: si dos subidas compartieran nombre, el storage pisaría (o pegaría) uno sobre otro. */
const uniqueName = (extension?: string) => extension ? `${randomUUID()}.${extension}` : randomUUID();

/**
 * Las imágenes que llegan por URL (solo de los hosts de `UPLOAD_URL_HOSTS`, lo
 * valida el schema) se copian al storage al guardar el ejercicio. Los archivos
 * no pasan por acá: se suben antes con `POST /exercises/media`.
 */
export const uploadImages = async (req: LoggedRequest, res: Response, next: NextFunction): Promise<void> => {
    const images: Media[] = (req.body.images || []).filter(isImageUrlToUpload);
    for (const image of images) {
        try {
            const response = await storageService.uploadExerciseImageByUrl(uniqueName(), image.url);
            image.storedUrl = response.data.previewLink;
        } catch (error) {
            logger.error('Error found on image upload', {req, error, params: {url: image.url}});
        }
    }
    next();
}

/* En memoria: el archivo se valida entero (tipo, tamaño y firma) antes de mandarlo al storage. */
const receiveFile = multer({
    storage: multer.memoryStorage(),
    limits: {fileSize: Math.max(...Object.values(MAX_MEDIA_BYTES)), files: 1},
    fileFilter: (req, file, callback) => callback(null, MEDIA_TYPES.includes(file.mimetype?.toLowerCase())),
}).single('file');

const badRequest = (detail: string) => new ApiError(constants.HTTP_STATUS_BAD_REQUEST, 'Bad Request', detail);

/** Lee el archivo del multipart (campo `file`). */
export const receiveMediaFile = (req: LoggedRequest, res: Response, next: NextFunction): void => {
    receiveFile(req as any, res, (error?: any) => {
        if (error?.code === 'LIMIT_FILE_SIZE') {
            return next(badRequest(`El archivo supera el máximo de ${MAX_MEDIA_BYTES.video / 1024 / 1024} MB`));
        }
        if (error) {
            return next(badRequest(error.message));
        }
        next();
    });
}

/** Valida el archivo, lo sube al storage y devuelve la URL con la que se guarda en el ejercicio. */
export const uploadMedia = async (req: LoggedRequest & { file?: MulterFile }, res: Response, next: NextFunction): Promise<void> => {
    const file = req.file;
    if (!file) {
        return next(badRequest(`Falta el archivo, o su tipo no está permitido. Se aceptan: ${MEDIA_TYPES.join(', ')}`));
    }
    const check = checkMediaFile(file.buffer, file.mimetype);
    if ('error' in check) {
        return next(badRequest(check.error));
    }
    try {
        const response = await storageService.uploadExerciseMedia(uniqueName(check.extension), file.buffer, file.mimetype);
        res.json({kind: check.kind, storedUrl: response.data.previewLink});
    } catch (error) {
        logger.error('Error found on media upload', {req, error, params: {mimetype: file.mimetype, size: file.size}});
        next(new ApiError(constants.HTTP_STATUS_BAD_GATEWAY, 'Bad Gateway', 'No se pudo subir el archivo al storage'));
    }
}

export const addBaseId = async (req: LoggedRequest, res: Response, next: NextFunction): Promise<void> => {
    const _id: any = req.params.id;
    if(!req.body.baseId) {
        req.body.baseId = _id;
    }
    next();
}

export const addUpdatedAtToBody = async (req: LoggedRequest, res: Response, next: NextFunction): Promise<void> => {
    req.body.updatedAt = new Date();
    next();
}
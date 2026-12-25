import {randomUUID} from "crypto";
import {constants} from "http2";
import multer from "multer";
import {ApiError, LoggedRequest} from "@consus/node-core";
import {Response, NextFunction} from "express";
import {storageService} from "../shared/storage.service";
import {logger} from "../core/logger";
import {Media} from "./exercise.interface";
import {checkMediaFile, detectImageType, isImageUrlToUpload, MAX_MEDIA_BYTES, MEDIA_TYPES} from "./exercise.media";
import {downloadRemoteImage, RemoteImageError} from "../shared/remoteImage";
import {MulterFile} from "../shared/multer.interface";

/* Cada archivo con un nombre propio: si dos subidas compartieran nombre, el storage pisaría (o pegaría) uno sobre otro. */
const uniqueName = (extension?: string) => extension ? `${randomUUID()}.${extension}` : randomUUID();

const badRequest = (detail: string) => new ApiError(constants.HTTP_STATUS_BAD_REQUEST, 'Bad Request', detail);

const IMAGE_TYPES = MEDIA_TYPES.filter(type => type.startsWith('image/'));

/**
 * Descarga la imagen de cualquier sitio público, valida que sea una imagen real
 * (por su firma, no por lo que diga el sitio) y la sube al storage. Devuelve la
 * URL en el storage, o lanza un `RemoteImageError` con el motivo para el usuario.
 */
export const copyImageFromUrl = async (url: string): Promise<string> => {
    const {buffer} = await downloadRemoteImage(url, {maxBytes: MAX_MEDIA_BYTES.image});
    const mimetype = detectImageType(buffer);
    if (!mimetype) {
        throw new RemoteImageError(`La URL no es una imagen (se aceptan ${IMAGE_TYPES.join(', ')}). Si es una página, abrí la imagen sola y copiá su dirección.`);
    }
    const check = checkMediaFile(buffer, mimetype);
    if ('error' in check) {
        throw new RemoteImageError(check.error);
    }
    const response = await storageService.uploadExerciseMedia(uniqueName(check.extension), buffer, mimetype);
    return response.data.previewLink as string;
}

/**
 * Las imágenes que llegan por URL y todavía no están en el storage se copian al
 * guardar el ejercicio. El cliente ya las sube al agregarlas (`POST /media/url`),
 * así que acá solo caen las de clientes viejos o de la API directa.
 */
export const uploadImages = async (req: LoggedRequest, res: Response, next: NextFunction): Promise<void> => {
    const images: Media[] = (req.body.images || []).filter(isImageUrlToUpload);
    for (const image of images) {
        try {
            image.storedUrl = await copyImageFromUrl(image.url);
        } catch (error) {
            logger.error('Error found on image upload', {req, error, params: {url: image.url}});
        }
    }
    next();
}

/** `POST /media/url` con `{url}`: copia la imagen de esa URL al storage y devuelve su `storedUrl`. */
export const uploadMediaFromUrl = async (req: LoggedRequest, res: Response, next: NextFunction): Promise<void> => {
    const url = req.body?.url;
    if (typeof url !== 'string' || !url.trim() || url.length > 5000) {
        return next(badRequest('Falta la URL de la imagen'));
    }
    try {
        const storedUrl = await copyImageFromUrl(url.trim());
        res.json({kind: 'image', storedUrl});
    } catch (error) {
        if (error instanceof RemoteImageError) {
            return next(badRequest(error.message));
        }
        logger.error('Error found on media upload by url', {req, error, params: {url}});
        next(new ApiError(constants.HTTP_STATUS_BAD_GATEWAY, 'Bad Gateway', 'No se pudo subir la imagen al storage'));
    }
}

/* En memoria: el archivo se valida entero (tipo, tamaño y firma) antes de mandarlo al storage. */
const receiveFile = multer({
    storage: multer.memoryStorage(),
    limits: {fileSize: Math.max(...Object.values(MAX_MEDIA_BYTES)), files: 1},
    fileFilter: (req, file, callback) => callback(null, MEDIA_TYPES.includes(file.mimetype?.toLowerCase())),
}).single('file');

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
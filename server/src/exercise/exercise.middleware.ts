import {Types} from "mongoose";
import {LoggedRequest} from "@consus/node-core";
import {Response, NextFunction} from "express";
import {storageService} from "../shared/storage.service";
import {logger} from "../core/logger";
import {Media} from "./exercise.interface";

const isImageDefine = media => media.url || media.file
const isVideoToUpload = video => video.file;

export const uploadImages = async (req: LoggedRequest, res: Response, next: NextFunction): Promise<void> => {
    if (!req.body.images.some(isImageDefine)) {
        return next();
    };

    let _id: any = req.params.id;
    if (!_id) {
        _id = new Types.ObjectId()
        req.body._id = _id;
    }

    const images: Media[] = req.body.images.filter(isImageDefine);

    let lastIndex = 0;
    try {
        for (let i = 0; i < images.length; i++) {
            lastIndex = i;
            const image = images[i];
            image.storedUrl = await uploadImage(_id, i, image.file || image.url, !!image.file)
        }
    } catch (error) {
        logger.error('Error found on image upload', {
            req,
            error,
            params: {
                _id: req.body.id + lastIndex,
                url: images[lastIndex]?.url,
                file: images[lastIndex]?.file?.substring(0, 50),
            }
        });
        // next(error);
    }

    next();
}

export const uploadVideos = async (req: LoggedRequest, res: Response, next: NextFunction): Promise<void> => {
    if (!req.body.videos.some(isVideoToUpload)) {
        return next();
    };

    let _id: any = req.params.id;
    if (!_id) {
        _id = new Types.ObjectId()
        req.body._id = _id;
    }

    const videos: Media[] = req.body.videos.filter(isVideoToUpload);

    let lastIndex = 0;
    try {
        for (let i = 0; i < videos.length; i++) {
            lastIndex = i;
            const video = videos[i];
            video.storedUrl = await uploadImage(_id, i, video.file, !!video.file)
        }
    } catch (error) {
        logger.error('Error found on video upload', {
            req,
            error,
            params: {
                _id: req.body.id + lastIndex,
                url: videos[lastIndex]?.url,
                file: videos[lastIndex]?.file?.substring(0, 50),
            }
        });
        // next(error);
    }

    next();
}

const uploadImage = async (id: string, index: number, image: string, isFile: boolean) => {
    const imageId = id + index;
    try {
        let response;
        if (isFile) {
            response = await storageService.uploadExerciseImageByBase64(imageId, image)
        } else {
            response = await storageService.uploadExerciseImageByUrl(imageId, image)
        }
        return response.data.previewLink;
    } catch (error) {
        throw error;
    };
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
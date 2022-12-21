import {Types} from "mongoose";
import {LoggedRequest} from "@consus/node-core";
import {Response, NextFunction} from "express";
import {storageService} from "../shared/storage.service";
import {logger} from "../core/logger";
import {Image} from "./exercise.interface";

const isImageDefine = image => image.url || image.file

export const uploadImages = async (req: LoggedRequest, res: Response, next: NextFunction): Promise<void> => {
    if (!req.body.images.some(isImageDefine)) {
        return next();
    };

    let _id: any = req.params.id;
    if (!_id) {
        _id = new Types.ObjectId()
        req.body._id = _id;
    }

    const images: Image[] = req.body.images.filter(isImageDefine);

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
                file: images[lastIndex]?.file,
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

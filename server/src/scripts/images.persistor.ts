import {connectToMongo} from "../core/mongo";
import {ExerciseModel} from "../exercise/exercise.model";
import {ApiLogger, Result} from "@consus/node-core";
import {storageService} from "../shared/storage.service";
import fs from "fs";

const logger = new ApiLogger('./images-persistor.log');

function sleep(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

const main = async () => {
    await connectToMongo();
    const exercises = await ExerciseModel.find().lean();
    const success = [];
    const errors = [];

    logger.info(`Persisting [${exercises.length}] exercises images...`, {action: 'PERSIST_IMAGES', result: Result.IN_PROGRESS});

    for(const exercise of exercises) {
        await sleep(500 + Math.floor(Math.random() * 1000));
        logger.info(`Persisting image for exercise [${exercise._id}]...`, {action: 'PERSIST_IMAGE', result: Result.IN_PROGRESS})

        if(exercise.images.length === 0) {
            logger.info(`Exercise [${exercise._id}] doesn't have images...`, {action: 'PERSIST_IMAGE', result: Result.SUCCESS})
            success.push(exercise._id);
        }

        const images = [...exercise.images];
        let modified = false;

        for(let i = 0; i<images.length; i++) {
            const image = images[i];
            if(image.storedUrl && image.storedUrl.startsWith('https:\/\/kaizenrecord.com')) {
                logger.info(`Image for exercise [${exercise._id}] already stored...`, {action: 'PERSIST_IMAGE', result: Result.IN_PROGRESS})
                continue;
            }

            const url = image.storedUrl || image.url;
            if(!url) {
                logger.info(`Image for exercise [${exercise._id}] doesn't have url...`, {action: 'PERSIST_IMAGE', result: Result.IN_PROGRESS})
                continue;
            }
            const imageId = exercise._id + '-' + i;
            try {
                const response = await storageService.uploadExerciseImageByUrl(imageId, url);
                images[i] = {storedUrl: response.data.previewLink};
                modified = true;
            } catch (e) {
                logger.error(`Error uploading image for exercise [${exercise._id}]`, {action: 'PERSIST_IMAGE', error: e});
                errors.push({id: exercise._id, error: e.message});
            }
        }

        if(!modified) {
            logger.info(`Exercise [${exercise._id}] images already stored...`, {action: 'PERSIST_IMAGE', result: Result.SUCCESS});
            success.push(exercise._id);
            continue;
        }

        try {
            logger.info(`Updating exercise [${exercise._id}] with new images...`, {action: 'PERSIST_IMAGE', result: Result.IN_PROGRESS});
            await ExerciseModel.updateOne({_id: exercise._id}, {$set: {images}});
            success.push(exercise._id);
        } catch (e: any) {
            logger.error(`Error updating exercise [${exercise._id}] with new images`, {action: 'PERSIST_IMAGE', error: e});
            errors.push({id: exercise._id, error: e.message});
            continue;
        }

        logger.info(`Exercise [${exercise._id}] images persisted...`, {action: 'PERSIST_IMAGE', result: Result.SUCCESS});
    }

    fs.writeFileSync('./persisted-exercises.json', JSON.stringify(success, null, 2));
    fs.writeFileSync('./error-exercises.json', JSON.stringify(errors, null, 2));
};

main();


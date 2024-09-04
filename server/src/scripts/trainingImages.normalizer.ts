import {ApiLogger, Result} from "@consus/node-core";
import {TrainingModel} from "../training/training.model";
import {ExerciseModel} from "../exercise/exercise.model";
import fs from "fs";
import {connectToMongo} from "../core/mongo";

const logger = new ApiLogger('./training-normalizer.log');

const main = async () => {
    await connectToMongo();

    const trainings = await TrainingModel.find();
    // const trainings = [[...(await TrainingModel.find())].shift()];
    const success = [];
    const errors = [];

    logger.info('Normalizing training exercises images...', {action: 'NORMALIZE_IMAGES', result: Result.IN_PROGRESS});

    for(const training of trainings) {
        logger.info(`Processing training [${training._id}]`, {action: 'NORMALIZE_IMAGES', result: Result.IN_PROGRESS});

        logger.info('Normalizing training routine images...', {action: 'NORMALIZE_IMAGES', result: Result.IN_PROGRESS});

        for(const day of training.routine.days) {
            for (const exerciseGroup of day.exerciseGroups) {
                for(const exercise of exerciseGroup.exercises) {
                    const storedBaseExercise = await ExerciseModel.findById(exercise.base._id);
                    if(!storedBaseExercise) {
                        logger.error(`Base exercise [${exercise.base._id}] not found`, {action: 'NORMALIZE_IMAGES', error: new Error('Base exercise not found')});
                        errors.push({id: exercise.base._id, error: 'Base exercise not found'});
                        continue;
                    }
                    exercise.base.images = storedBaseExercise.images;
                }
            }
        }

        logger.info('Normalizing training days images...', {action: 'NORMALIZE_IMAGES', result: Result.IN_PROGRESS});

        for(const day of training.days) {
            for (const exerciseGroup of day.exerciseGroups) {
                for(const exercise of exerciseGroup.exercises) {
                    const storedBaseExercise = await ExerciseModel.findById(exercise.base._id);
                    if(!storedBaseExercise) {
                        logger.error(`Base exercise [${exercise.base._id}] not found`, {action: 'NORMALIZE_IMAGES', error: new Error('Base exercise not found')});
                        errors.push({id: exercise.base._id, error: 'Base exercise not found'});
                        continue;
                    }
                    exercise.base.images = storedBaseExercise.images;
                }
            }
        }

        try {
            logger.info('Updating training images...', {action: 'NORMALIZE_IMAGES', result: Result.IN_PROGRESS})
            await training.save();
            success.push(training._id);
        } catch (e) {
            logger.error(`Error updating training [${training._id}]`, {action: 'NORMALIZE_IMAGES', error: e});
            errors.push({id: training._id, error: e.message});
        }

        logger.info('Training images normalized', {action: 'NORMALIZE_IMAGES', result: Result.SUCCESS});
    }

    fs.writeFileSync('./normalized-routines.json', JSON.stringify(success, null, 2));
    fs.writeFileSync('./error-routines.json', JSON.stringify(errors, null, 2));
}

main();

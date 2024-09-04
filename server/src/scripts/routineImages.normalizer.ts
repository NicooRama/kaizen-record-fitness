import {connectToMongo} from "../core/mongo";
import {RoutineModel} from "../routine/routine.model";
import {ApiLogger, Result} from "@consus/node-core";
import {ExerciseModel} from "../exercise/exercise.model";
import fs from "fs";

const logger = new ApiLogger('./routine-normalizer.log');

const main = async () => {
    await connectToMongo();
    const routines = await RoutineModel.find();
    // const routines = [[...(await RoutineModel.find())].shift()];
    const success = [];
    const errors = [];

    logger.info('Normalizing routine exercises images...', {action: 'NORMALIZE_IMAGES', result: Result.IN_PROGRESS});

    for(const routine of routines) {
        logger.info(`Processing routine [${routine._id}]`, {action: 'NORMALIZE_IMAGES', result: Result.IN_PROGRESS});
        for(const day of routine.days) {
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
            logger.info('Updating routine images...', {action: 'NORMALIZE_IMAGES', result: Result.IN_PROGRESS})
            await routine.save();
            success.push(routine._id);
        } catch (e) {
            logger.error(`Error updating routine [${routine._id}]`, {action: 'NORMALIZE_IMAGES', error: e});
            errors.push({id: routine._id, error: e.message});
        }

        logger.info('Routine images normalized', {action: 'NORMALIZE_IMAGES', result: Result.SUCCESS});
    }

    fs.writeFileSync('./normalized-routines.json', JSON.stringify(success, null, 2));
    fs.writeFileSync('./error-routines.json', JSON.stringify(errors, null, 2));
}

main();

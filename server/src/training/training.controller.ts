import {apiLogging, LoggedRequest, MongoRequest, UserRequest} from "@consus/node-core";
import {Response} from "express";
import {logger} from "../core/logger";
import {TrainingService} from "./training.service";

const logging = apiLogging(logger, 'Training history')

const findTrainingExerciseHistory = async (req: LoggedRequest & MongoRequest & UserRequest, res: Response): Promise<void> => {
    logging.all.start(req);
    const {baseId} = req.params;
    try {
        const history = await TrainingService.findTrainingExerciseHistory(req.user._id, baseId);
        res.json(history);
    } catch (error) {
        logging.all.error(req, error);
    }
    logging.all.finish(req);
}

export const TrainingController = {
    findTrainingExerciseHistory
}

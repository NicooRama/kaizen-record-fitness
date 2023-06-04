import { LoggedRequest, MongoRequest, UserRequest } from "@consus/node-core";
import { Response } from "express";
export declare const TrainingController: {
    findTrainingExerciseHistory: (req: LoggedRequest & MongoRequest & UserRequest, res: Response) => Promise<void>;
};

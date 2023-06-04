import { TrainingExerciseHistory } from "./training.interface";
export declare const TrainingService: {
    findTrainingExerciseHistory: (userId: string, baseId: string) => Promise<TrainingExerciseHistory>;
};

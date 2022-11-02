import {fitnessApiAxiosInstance} from "../core/axios";
import {Exercise} from "./exercise.interface";
import {NotifierService} from "../shared/notifier/notifier.service";
import {ExerciseMessages} from "./exercise.messages";


export const ExerciseService = {
    delete: (id: string) => fitnessApiAxiosInstance.delete(`/exercises/${id}`),
    update: (exercise: Exercise) => fitnessApiAxiosInstance.patch(`/exercises/${exercise._id}`, exercise),
    create: (exercise: Exercise) => fitnessApiAxiosInstance.post(`/exercises`, exercise),
    find: async (id: string, params = {}) => {
        try {
            const response = await fitnessApiAxiosInstance.get(`/exercises/${id}`, {params})
            return response.data;
        } catch (e) {
            console.log(e);
            NotifierService.showError(ExerciseMessages.LOAD_ERROR)
        }
    },
    all: async (params: any = {}) => {
        try {
            const response = await fitnessApiAxiosInstance.get(`/exercises`, {params});
            return response.data;
        } catch (e) {
            console.log(e);
            NotifierService.showError(ExerciseMessages.LOAD_LIST_ERROR);
        }
        return [];
    },
}

import {apiAxiosInstance} from "../core/axios";
import {Training, TrainingExerciseHistory} from "./training.interface";
import {NotifierService} from "../shared/notifier/notifier.service";
import {TrainingMessages} from "./training.messages";
import {AxiosResponse} from "axios";

export const TrainingService = {
    delete: (id: string) => apiAxiosInstance.delete(`/trainings/${id}`),
    update: (training: Training) => apiAxiosInstance.patch(`/trainings/${training._id}`, training),
    create: (training: Training) => apiAxiosInstance.post(`/trainings`, training),
    find: async (id: string, params = {}) => {
        try {
            const response = await apiAxiosInstance.get(`/trainings/${id}`, {params})
            return response.data;
        } catch (e) {
            console.log(e);
            NotifierService.showError(TrainingMessages.LOAD_ERROR)
        }
    },
    exerciseHistory: async (baseId: string): Promise<TrainingExerciseHistory> => {
        const response: AxiosResponse<TrainingExerciseHistory> = await apiAxiosInstance.get(`/trainings/exercises/${baseId}`)
        return response.data;
    },
    all: async (params: any = {}) => {
        try {
            const response = await apiAxiosInstance.get(`/trainings`, {params});
            return response.data;
        } catch (e) {
            console.log(e);
            NotifierService.showError(TrainingMessages.LOAD_LIST_ERROR);
        }
        return [];
    },
    allPaginated: async (pageNumber: number, queryParams: any = {}): Promise<{items: Training[], prevPage?: number, nextPage?: number}> => {
        const limit = 12;
        const offset = (pageNumber - 1) * limit;
        try {
            const response = await apiAxiosInstance.get(`/trainings`, {params: {...queryParams, offset, limit}});
            const totalCount = Number(response.headers['x-total-count']);
            const hasNextPage = (pageNumber * limit) < totalCount;
            return {
                items: response.data,
                prevPage: pageNumber !== 1 ? pageNumber - 1 : undefined,
                nextPage: hasNextPage ? pageNumber + 1 : undefined,
            }
        } catch (e) {
            console.log(e);
            NotifierService.showError(TrainingMessages.LOAD_LIST_ERROR);
            throw e;
        }
    },
}

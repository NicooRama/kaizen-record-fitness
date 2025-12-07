import {apiAxiosInstance} from "../core/axios";
import {Exercise} from "./exercise.interface";
import {NotifierService} from "../shared/notifier/notifier.service";
import {ExerciseMessages} from "./exercise.messages";


export const ExerciseService = {
    delete: (id: string) => apiAxiosInstance.delete(`/exercises/${id}`),
    update: (exercise: Exercise) => apiAxiosInstance.patch(`/exercises/${exercise._id}`, exercise),
    create: (exercise: Exercise) => apiAxiosInstance.post(`/exercises`, exercise),
    find: async (id: string, params = {}) => {
        try {
            const response = await apiAxiosInstance.get(`/exercises/${id}`, {params})
            return response.data;
        } catch (e) {
            console.log(e);
            NotifierService.showError(ExerciseMessages.LOAD_ERROR)
        }
    },
    all: async (params: any = {}) => {
        try {
            const response = await apiAxiosInstance.get(`/exercises`, {params});
            return response.data;
        } catch (e) {
            console.log(e);
            NotifierService.showError(ExerciseMessages.LOAD_LIST_ERROR);
        }
        return [];
    },
    allPaginated: async (pageNumber: number, queryParams: any = {}): Promise<{
        items: Exercise[],
        totalCount: number,
        prevPage?: number,
        nextPage?: number
    }> => {
        const limit = 12;
        const offset = (pageNumber - 1) * limit;
        try {
            const response = await apiAxiosInstance.get(`/exercises`, {params: {...queryParams, offset, limit}});
            const totalCount = Number(response.headers['x-total-count']);
            const hasNextPage = (pageNumber * limit) < totalCount;
            return {
                items: response.data,
                totalCount,
                prevPage: pageNumber !== 1 ? pageNumber - 1 : undefined,
                nextPage: hasNextPage ? pageNumber + 1 : undefined,
            }
        } catch (e) {
            console.log(e);
            NotifierService.showError(ExerciseMessages.LOAD_LIST_ERROR);
            throw e;
        }
    },
}

import {fitnessApiAxiosInstance} from "../core/axios";
import {Routine} from "./routine.interface";
import {NotifierService} from "../shared/notifier/notifier.service";
import {RoutineMessages} from "./routine.messages";

export const RoutineService = {
    delete: (id: string) => fitnessApiAxiosInstance.delete(`/routines/${id}`),
    update: (routine: Routine) => fitnessApiAxiosInstance.patch(`/routines/${routine._id}`, routine),
    create: (routine: Routine) => fitnessApiAxiosInstance.post(`/routines`, routine),
    find: async (id: string, params = {}) => {
        try {
            const response = await fitnessApiAxiosInstance.get(`/routines/${id}`, {params})
            return response.data;
        } catch (e) {
            console.log(e);
            NotifierService.showError(RoutineMessages.LOAD_ERROR)
        }
    },
    all: async (params: any = {}) => {
        try {
            const response = await fitnessApiAxiosInstance.get(`/routines`, {params});
            return response.data;
        } catch (e) {
            console.log(e);
            NotifierService.showError(RoutineMessages.LOAD_LIST_ERROR);
        }
        return [];
    },
    allPaginated: async (pageNumber: number, queryParams: any = {}): Promise<{items: Routine[], prevPage?: number, nextPage?: number}> => {
        const limit = 12;
        const offset = (pageNumber - 1) * limit;
        try {
            const response = await fitnessApiAxiosInstance.get(`/routines`, {params: {...queryParams, offset, limit}});
            const totalCount = Number(response.headers['x-total-count']);
            const hasNextPage = (pageNumber * limit) < totalCount;
            return {
                items: response.data,
                prevPage: pageNumber !== 1 ? pageNumber - 1 : undefined,
                nextPage: hasNextPage ? pageNumber + 1 : undefined,
            }
        } catch (e) {
            console.log(e);
            NotifierService.showError(RoutineMessages.LOAD_LIST_ERROR);
            throw e;
        }
    },
}

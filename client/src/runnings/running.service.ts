import {apiAxiosInstance} from "../core/axios";
import {Running} from "./running.interface";
import {NotifierService} from "../shared/notifier/notifier.service";
import {RunningMessages} from "./running.messages";

export const RunningService = {
    delete: (id: string) => apiAxiosInstance.delete(`/runnings/${id}`),
    update: (running: Running) => apiAxiosInstance.patch(`/runnings/${running._id}`, running),
    create: (running: Running) => apiAxiosInstance.post(`/runnings`, running),
    find: async (id: string, params = {}) => {
        try {
            const response = await apiAxiosInstance.get(`/runnings/${id}`, {params})
            return response.data;
        } catch (e) {
            console.log(e);
            NotifierService.showError(RunningMessages.LOAD_ERROR)
        }
    },
    all: async (params: any = {}) => {
        try {
            const response = await apiAxiosInstance.get(`/runnings`, {params});
            return response.data;
        } catch (e) {
            console.log(e);
            NotifierService.showError(RunningMessages.LOAD_LIST_ERROR);
        }
        return [];
    },
    allPaginated: async (pageNumber: number, queryParams: any = {}): Promise<{items: Running[], prevPage?: number, nextPage?: number}> => {
        const limit = 12;
        const offset = (pageNumber - 1) * limit;
        try {
            const response = await apiAxiosInstance.get(`/runnings`, {params: {...queryParams, offset, limit}});
            const totalCount = Number(response.headers['x-total-count']);
            const hasNextPage = (pageNumber * limit) < totalCount;
            return {
                items: response.data,
                prevPage: pageNumber !== 1 ? pageNumber - 1 : undefined,
                nextPage: hasNextPage ? pageNumber + 1 : undefined,
            }
        } catch (e) {
            console.log(e);
            NotifierService.showError(RunningMessages.LOAD_LIST_ERROR);
            throw e;
        }
    },
}

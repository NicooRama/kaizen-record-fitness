import {fitnessApiAxiosInstance} from "../core/axios";
import {Static} from "./static.interfaces";


export const StaticService = {
    delete: (id: string) => fitnessApiAxiosInstance.delete(`/statics/${id}`),
    update: (staticc: Static) => fitnessApiAxiosInstance.patch(`/statics/${staticc._id}`, staticc),
    create: (staticc: Static) => fitnessApiAxiosInstance.post(`/statics`, staticc),
    find: (id: string, params = {}) => fitnessApiAxiosInstance.get(`/statics/${id}`, {params}),
    all: async (params: any = {}) => {
        try {
            const response = await fitnessApiAxiosInstance.get(`/statics`, {params});
            return response.data;
        } catch (e) {
            throw e;
        }
    },
}

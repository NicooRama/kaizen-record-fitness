import {apiAxiosInstance} from "../core/axios";
import {Static} from "./static.interfaces";


export const StaticService = {
    delete: (id: string) => apiAxiosInstance.delete(`/statics/${id}`),
    update: (staticc: Static) => apiAxiosInstance.patch(`/statics/${staticc._id}`, staticc),
    create: (staticc: Static) => apiAxiosInstance.post(`/statics`, staticc),
    find: (id: string, params = {}) => apiAxiosInstance.get(`/statics/${id}`, {params}),
    all: async (params: any = {}) => {
        try {
            const response = await apiAxiosInstance.get(`/statics`, {params});
            return response.data;
        } catch (e) {
            throw e;
        }
    },
}

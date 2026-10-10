import {apiAxiosInstance} from "../core/axios";
import {Static} from "./static.interface";

const baseUrl = '/statics';

export const StaticService = {
    all: async (params: Record<string, unknown> = {}): Promise<Static[]> => {
        const response = await apiAxiosInstance.get(baseUrl, {params});
        return response.data || [];
    },
    create: (staticc: Static) => apiAxiosInstance.post(baseUrl, staticc),
    update: (staticc: Static) => apiAxiosInstance.patch(`${baseUrl}/${staticc._id}`, staticc),
    delete: (id: string) => apiAxiosInstance.delete(`${baseUrl}/${id}`),
}

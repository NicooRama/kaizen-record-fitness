import {apiAxiosInstance} from "../core/axios";
import {StaticType} from "./staticType.interface";

export const StaticTypeService = {
    delete: (id: string) => apiAxiosInstance.delete(`/static-types/${id}`),
    update: (staticType: StaticType) => apiAxiosInstance.patch(`/static-types/${staticType._id}`, staticType),
    create: (staticType: StaticType) => apiAxiosInstance.post(`/static-types`, staticType),
    find: async (id: string, params = {}) => {
        try{
            const response = await apiAxiosInstance.get(`/static-types/${id}`, {params});
            return response.data;
        }catch(e){
            throw e;
        }
    },
    all: async (params: any = {}) => {
        try {
            const response = await apiAxiosInstance.get(`/static-types`, {params});
            return response.data;
        } catch (e) {
            throw e;
        }
    },
}

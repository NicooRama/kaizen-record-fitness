import {fitnessApiAxiosInstance} from "../core/axios";
import {StaticType} from "./staticType.interface";

export const StaticTypeService = {
    delete: (id: string) => fitnessApiAxiosInstance.delete(`/static-types/${id}`),
    update: (staticType: StaticType) => fitnessApiAxiosInstance.patch(`/static-types/${staticType._id}`, staticType),
    create: (staticType: StaticType) => fitnessApiAxiosInstance.post(`/static-types`, staticType),
    find: async (id: string, params = {}) => {
        try{
            const response = await fitnessApiAxiosInstance.get(`/static-types/${id}`, {params});
            return response.data;
        }catch(e){
            throw e;
        }
    },
    all: async (params: any = {}) => {
        try {
            const response = await fitnessApiAxiosInstance.get(`/static-types`, {params});
            return response.data;
        } catch (e) {
            throw e;
        }
    },
}

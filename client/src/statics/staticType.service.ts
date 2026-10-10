import {apiAxiosInstance} from "../core/axios";
import {StaticType} from "./static.interface";

const baseUrl = '/static-types';

export const StaticTypeService = {
    all: async (): Promise<StaticType[]> => {
        const response = await apiAxiosInstance.get(baseUrl, {params: {sort: 'name'}});
        return response.data || [];
    },
    create: (staticType: StaticType) => apiAxiosInstance.post<{ data: StaticType }>(baseUrl, staticType),
    /** Al renombrar, el server también actualiza la copia del tipo que guarda cada valor. */
    update: (staticType: StaticType) => apiAxiosInstance.patch<{ data: StaticType }>(`${baseUrl}/${staticType._id}`, staticType),
}

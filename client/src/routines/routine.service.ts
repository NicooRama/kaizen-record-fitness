import {apiAxiosInstance} from "../core/axios";
import {Routine} from "./routine.interface";

const baseUrl = '/routines';

export const RoutineService = {
    /** Las rutinas del usuario y las del sistema. Son pocas: se traen todas y se filtran en el front. */
    all: async (): Promise<Routine[]> => {
        const response = await apiAxiosInstance.get(baseUrl, {params: {sort: 'name'}});
        return response.data || [];
    },
    find: async (id: string): Promise<Routine> => {
        const response = await apiAxiosInstance.get(`${baseUrl}/${id}`);
        return response.data;
    },
    create: (routine: Partial<Routine>) => apiAxiosInstance.post<{ data: Routine }>(baseUrl, routine),
    update: (routine: Partial<Routine>) => apiAxiosInstance.patch<{ data: Routine }>(`${baseUrl}/${routine._id}`, routine),
    delete: (id: string) => apiAxiosInstance.delete(`${baseUrl}/${id}`),
}

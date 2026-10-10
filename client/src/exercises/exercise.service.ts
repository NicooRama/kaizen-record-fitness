import {apiAxiosInstance} from "../core/axios";
import {Exercise} from "./exercise.interface";

const baseUrl = '/exercises';

export const ExerciseService = {
    /**
     * Todos los ejercicios del usuario más los del sistema. Son unos cientos, así
     * que se traen enteros: el filtrado, los conteos de cada filtro y el orden se
     * resuelven en el front sin volver a pedir nada.
     */
    all: async (): Promise<Exercise[]> => {
        const response = await apiAxiosInstance.get(baseUrl, {params: {sort: 'name'}});
        return response.data || [];
    },
    find: async (id: string): Promise<Exercise> => {
        const response = await apiAxiosInstance.get(`${baseUrl}/${id}`);
        return response.data;
    },
    create: (exercise: Partial<Exercise>) => apiAxiosInstance.post<{ data: Exercise }>(baseUrl, exercise),
    update: (exercise: Partial<Exercise>) => apiAxiosInstance.patch<{ data: Exercise }>(`${baseUrl}/${exercise._id}`, exercise),
    delete: (id: string) => apiAxiosInstance.delete(`${baseUrl}/${id}`),
}

import {apiAxiosInstance} from "../core/axios";
import {Training, TrainingDay, TrainingExerciseHistory} from "./training.interface";

const baseUrl = '/trainings';

export const TrainingService = {
    /** Los entrenamientos del usuario, los más recientes primero. Son pocas decenas: se traen todos. */
    all: async (): Promise<Training[]> => {
        const response = await apiAxiosInstance.get(baseUrl, {params: {sort: '-updatedAt'}});
        return response.data || [];
    },
    find: async (id: string): Promise<Training> => {
        const response = await apiAxiosInstance.get(`${baseUrl}/${id}`);
        return response.data;
    },
    create: (training: Training) => apiAxiosInstance.post<{ data: Training }>(baseUrl, training),
    update: (training: Training) => apiAxiosInstance.patch<{ data: Training }>(`${baseUrl}/${training._id}`, training),
    /** Guarda un solo día (el autoguardado del registro). */
    updateDay: (trainingId: string, dayIndex: number, day: TrainingDay, config?: { timeout?: number }) =>
        apiAxiosInstance.patch<{ data: TrainingDay }>(`${baseUrl}/${trainingId}/days/${dayIndex}`, day, config),
    delete: (id: string) => apiAxiosInstance.delete(`${baseUrl}/${id}`),
    /** Cada vez que se registró el ejercicio (o una copia propia de él), de la más vieja a la más nueva. */
    exerciseHistory: async (exerciseId: string): Promise<TrainingExerciseHistory | null> => {
        const response = await apiAxiosInstance.get(`${baseUrl}/exercises/${exerciseId}`);
        return response.data || null;
    },
}

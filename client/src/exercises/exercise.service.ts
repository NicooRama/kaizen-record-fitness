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
    /**
     * Sube una imagen o un video tal cual (multipart, sin base64) y devuelve la
     * URL en el storage: es lo que se guarda en el ejercicio.
     */
    uploadMedia: async (file: File, onProgress?: (percent: number) => void): Promise<{ kind: 'image' | 'video', storedUrl: string }> => {
        const form = new FormData();
        form.append('file', file);
        const response = await apiAxiosInstance.post(`${baseUrl}/media`, form, {
            onUploadProgress: event => event.total && onProgress?.(Math.round(event.loaded * 100 / event.total)),
        });
        return response.data;
    },
    /**
     * El server descarga la imagen de esa URL (de cualquier sitio), valida que sea
     * una imagen y la copia al storage: así no depende de que el sitio original
     * la siga publicando.
     */
    uploadImageFromUrl: async (url: string): Promise<{ kind: 'image', storedUrl: string }> => {
        const response = await apiAxiosInstance.post(`${baseUrl}/media/url`, {url});
        return response.data;
    },
}

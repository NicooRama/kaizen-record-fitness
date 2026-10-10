import {apiAxiosInstance} from "../core/axios";

export interface Me {
    _id: string;
    /** Está en `ADMIN_USER_IDS` del server: puede modificar los estáticos. */
    isAdmin: boolean;
}

export const MeService = {
    find: async (): Promise<Me> => {
        const response = await apiAxiosInstance.get('/me');
        return response.data;
    },
}

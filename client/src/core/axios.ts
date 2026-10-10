import axios from "axios";
import {config} from "./config";
import {basename} from "../basename";
import {clearSession, getStoredToken} from "../authentication/authentication.storage";
import {replaceTo} from "../shared/history";
import {clearQueryCache} from "./queryClient";

export const apiAxiosInstance = axios.create({
    baseURL: `${basename}/api`,
});

export const authAxiosInstance = axios.create({
    baseURL: `${config.authenticationApiUrl}/api`,
});

const axiosInstances = [apiAxiosInstance, authAxiosInstance];

export const setAuthorizationHeader = (token: string) => {
    axiosInstances.forEach(axiosInstance => axiosInstance.defaults.headers.common.Authorization = `Bearer ${token}`);
}

export const deleteAuthorizationHeader = () => {
    axiosInstances.forEach(axiosInstance => delete axiosInstance.defaults.headers.common.Authorization);
};

/**
 * Sesión vencida: la API responde 401 a un pedido que llevaba token. Se cierra
 * la sesión y se va a ingresar recordando dónde estaba, para volver después.
 * El caché se borra (puede entrar otro usuario); la cola de días sin enviar no:
 * es de cada usuario y se manda cuando vuelve a entrar.
 */
const expireSession = () => {
    const {pathname, search} = window.location;
    const path = pathname.startsWith(basename) ? pathname.slice(basename.length) || '/' : pathname;
    deleteAuthorizationHeader();
    clearQueryCache().catch(() => undefined);
    clearSession();
    replaceTo('/ingresar', {from: {pathname: path, search}, expired: true});
};

apiAxiosInstance.interceptors.response.use(undefined, error => {
    if (error?.response?.status === 401 && error.config?.headers?.Authorization && getStoredToken()) {
        expireSession();
    }
    return Promise.reject(error);
});

const token = getStoredToken();
if (token) {
    setAuthorizationHeader(token);
}

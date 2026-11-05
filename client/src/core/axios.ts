import axios from "axios";
import {basename} from "../basename";

export const apiAxiosInstance = axios.create({
    baseURL: `${basename}/api`,
});

/**
 * Se resuelve cuando ya hay sesión de Auth0 y se puede pedir el token.
 *
 * Auth0 marca la sesión como iniciada ANTES de tener el access token (es una ida
 * y vuelta a Auth0): una pantalla que pide algo apenas se sabe que hay usuario
 * saldría sin `Authorization` y se comería un 401. Mismo mecanismo que el diario.
 */
let markSessionReady: () => void = () => undefined;
const sessionReady = new Promise<void>((resolve) => {
    markSessionReady = resolve;
});

/* Con tope: si la sesión nunca llega, el pedido sale igual y falla con un 401
   visible en vez de dejar la pantalla cargando para siempre. */
export const waitForSession = (timeoutMs = 5000): Promise<unknown> =>
    Promise.race([sessionReady, new Promise((resolve) => setTimeout(resolve, timeoutMs))]);

type TokenGetter = () => Promise<string | undefined>;

let getToken: TokenGetter | undefined;
/** El último token que se consiguió: sin señal no se puede renovar y se usa este. */
let lastToken: string | undefined;

/**
 * Lo llama la sesión de Auth0 apenas hay usuario. Cada pedido pide el token al
 * SDK (que lo tiene en caché y lo renueva con el refresh token cuando vence), así
 * una app abierta varios días no queda con un token viejo.
 */
export const setTokenGetter = (getter: TokenGetter) => {
    getToken = getter;
    markSessionReady();
};

export const clearTokenGetter = () => {
    getToken = undefined;
    lastToken = undefined;
};

/* El header se pone en cada pedido (y no en los defaults) porque axios fusiona
   los defaults ANTES de correr los interceptores. */
apiAxiosInstance.interceptors.request.use(async (request) => {
    await waitForSession();
    if (getToken) {
        try {
            lastToken = await getToken();
        } catch {
            // Sin conexión o con la sesión vencida: sale con el último token. Si
            // venció, el server responde 401 y la sesión de Auth0 se encarga.
        }
    }
    if (lastToken) request.headers.set('Authorization', `Bearer ${lastToken}`);
    return request;
});

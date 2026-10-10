import {useSyncExternalStore} from "react";

/**
 * El pedido no llegó al server (sin señal, timeout): vale la pena reintentarlo.
 * Un error con respuesta (400, 500…) no se arregla reintentando lo mismo.
 */
export const isNetworkError = (error: any) => !!error && !error.response && (!!error.isAxiosError || error.code === 'ERR_NETWORK' || error.code === 'ECONNABORTED');

export const isOnline = () => typeof navigator === 'undefined' || navigator.onLine !== false;

const subscribe = (listener: () => void) => {
    window.addEventListener('online', listener);
    window.addEventListener('offline', listener);
    return () => {
        window.removeEventListener('online', listener);
        window.removeEventListener('offline', listener);
    };
};

/** Si el navegador dice que hay conexión. Con mala señal puede decir que sí y que los pedidos fallen igual. */
export const useOnline = () => useSyncExternalStore(subscribe, isOnline, () => true);

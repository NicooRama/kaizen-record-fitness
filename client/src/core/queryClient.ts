import {QueryClient} from "@tanstack/react-query";
import {createAsyncStoragePersister} from "@tanstack/query-async-storage-persister";
import {createStore, del, get, set} from "idb-keyval";

/**
 * Un 401/403 no se arregla reintentando: con el token vencido el front viejo
 * reintentaba sin fin (ver todo-prod.md). El resto de los errores sí, dos veces.
 */
const shouldRetry = (failureCount: number, error: any) => {
    const status = error?.response?.status;
    if (status === 401 || status === 403 || status === 404) return false;
    return failureCount < 2;
};

/** Cuánto sirve lo guardado en el dispositivo: con más de una semana sin abrir la app, se descarta. */
export const PERSIST_MAX_AGE = 7 * 24 * 60 * 60 * 1000;

/**
 * Cambiarlo descarta el caché guardado en todos los dispositivos: hace falta
 * cuando cambia la forma de lo que devuelve la API.
 */
export const PERSIST_BUSTER = 'v1';

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: Infinity,
            // Lo que no está en caché no se guarda en el dispositivo: tiene que vivir tanto como lo guardado.
            gcTime: PERSIST_MAX_AGE,
            refetchOnMount: true,
            refetchOnWindowFocus: false,
            retry: shouldRetry,
        },
        mutations: {
            // Sin conexión, una mutación por defecto queda en pausa con el botón cargando
            // para siempre. Mejor que falle y avise; el registro de días tiene su propia cola.
            networkMode: 'always',
        },
    },
});

/**
 * El caché de consultas se guarda en IndexedDB (el listado de entrenamientos
 * pesa varios MB: no entra en `localStorage`). Al abrir la app sin conexión se
 * ve lo último que se cargó.
 */
const cacheStore = typeof indexedDB === 'undefined' ? undefined : createStore('kaizen-fitness-cache', 'queries');
const CACHE_KEY = 'react-query';

export const queryPersister = createAsyncStoragePersister({
    storage: {
        getItem: key => get(key, cacheStore),
        setItem: (key, value) => set(key, value, cacheStore),
        removeItem: key => del(key, cacheStore),
    },
    key: CACHE_KEY,
    // IndexedDB guarda objetos: no hace falta pasarlos a texto (y con varios MB se nota).
    serialize: client => client as any,
    deserialize: client => client as any,
});

/** Al cerrar sesión: nada de lo del usuario queda en memoria ni en el dispositivo. */
export const clearQueryCache = async () => {
    queryClient.clear();
    await queryPersister.removeClient();
};

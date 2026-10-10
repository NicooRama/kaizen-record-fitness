import {Session, SessionUser} from "./authentication.interface";

/**
 * La sesión vive en `localStorage` (las mismas claves que usaba el front
 * anterior, así nadie tiene que volver a loguearse) y se expone como un store
 * externo: `useSession` se suscribe con `useSyncExternalStore`, sin redux ni
 * contexto.
 */
const TOKEN_KEY = 'token';
const USER_KEY = 'user';

const listeners = new Set<() => void>();

const readUser = (): SessionUser | null => {
    try {
        const user = JSON.parse(localStorage.getItem(USER_KEY) || 'null');
        return user?._id ? user : null;
    } catch {
        return null;
    }
};

let snapshot: Session = {
    token: localStorage.getItem(TOKEN_KEY),
    user: readUser(),
};

const emit = () => {
    snapshot = {token: localStorage.getItem(TOKEN_KEY), user: readUser()};
    listeners.forEach(listener => listener());
};

export const getStoredToken = () => snapshot.token;

export const getSessionSnapshot = () => snapshot;

export const subscribeToSession = (listener: () => void) => {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
};

export const saveSession = (token: string, user: SessionUser) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    emit();
};

export const clearSession = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    emit();
};

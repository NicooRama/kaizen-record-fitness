import {useEffect, useRef} from "react";
import {useAuth0} from "@auth0/auth0-react";
import {clearTokenGetter, setTokenGetter} from "../core/axios";
import {clearQueryCache} from "../core/queryClient";
import {basename} from "../basename";

/**
 * El `sub` de Auth0 del usuario con sesión, para lo que vive fuera de React (la
 * cola de días sin enviar es de cada usuario).
 */
let currentUserId: string | undefined;
export const getCurrentUserId = () => currentUserId;

/** Errores de Auth0 que no se arreglan reintentando: hay que volver a ingresar. */
const SESSION_EXPIRED_ERRORS = ['login_required', 'missing_refresh_token', 'invalid_grant', 'consent_required'];

const currentPath = () => {
    const {pathname, search} = window.location;
    const path = pathname.startsWith(basename) ? pathname.slice(basename.length) || '/' : pathname;
    return `${path}${search}`;
};

/**
 * Conecta la sesión de Auth0 con axios: apenas hay usuario, cada pedido saca el
 * token del SDK. Si Auth0 dice que la sesión venció (el refresh token caducó o se
 * revocó), se borra el caché (puede entrar otro usuario) y se vuelve al login,
 * recordando dónde estaba. La cola de días sin enviar no se borra: se manda
 * cuando vuelve a entrar.
 */
export const useAuth0Session = () => {
    const {user, isAuthenticated, getAccessTokenSilently, loginWithRedirect} = useAuth0();
    const redirecting = useRef(false);

    const userId = isAuthenticated ? user?.sub : undefined;

    /* Los efectos de los hijos corren antes que este: lo que necesite el usuario
       fuera de React espera a `waitForSession()`, que se resuelve acá. */
    useEffect(() => {
        currentUserId = userId;
        if (!userId) {
            clearTokenGetter();
            return;
        }
        setTokenGetter(async () => {
            try {
                return await getAccessTokenSilently();
            } catch (error: any) {
                if (SESSION_EXPIRED_ERRORS.includes(error?.error) && !redirecting.current) {
                    redirecting.current = true;
                    await clearQueryCache().catch(() => undefined);
                    await loginWithRedirect({appState: {returnTo: currentPath()}});
                }
                throw error;
            }
        });
    }, [userId, getAccessTokenSilently, loginWithRedirect]);
};

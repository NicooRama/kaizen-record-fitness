import {useCallback, useSyncExternalStore} from "react";

const MOBILE_MAX_WIDTH = 991;

/**
 * Returns true when the viewport width is less than 991px.
 *
 * Se suscribe a la media query con `useSyncExternalStore`: el valor sale de la
 * query en cada render y no hace falta copiarlo a un estado desde un efecto.
 */
export const useIsMobile = (maxWidth: number = MOBILE_MAX_WIDTH): boolean => {
    const query = `(max-width: ${maxWidth - 1}px)`;

    const subscribe = useCallback((onChange: () => void) => {
        const mediaQuery = window.matchMedia(query);
        mediaQuery.addEventListener("change", onChange);
        return () => mediaQuery.removeEventListener("change", onChange);
    }, [query]);

    return useSyncExternalStore(
        subscribe,
        () => window.matchMedia(query).matches,
        () => false,
    );
};

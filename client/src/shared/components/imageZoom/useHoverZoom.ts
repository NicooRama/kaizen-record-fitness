import React, {useCallback, useEffect, useRef, useState} from 'react';

/** Punto del cursor dentro del thumbnail, normalizado a 0..1. */
export interface ZoomOrigin {
    x: number;
    y: number;
}

/** Se abre con delay para que pasar el mouse de largo por una grilla no dispare
    un panel por cada imagen que toca en el camino. */
const OPEN_DELAY = 140;

const CENTER: ZoomOrigin = {x: 0.5, y: 0.5};

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

// Solo mouse: en touch el "hover" es el propio tap y en pen tampoco tiene sentido
// tapar media pantalla con un panel que no se puede cerrar. jsdom no implementa
// PointerEvent y deja `pointerType` en null, asi que la ausencia cuenta como mouse.
const isMousePointer = (event: React.PointerEvent<HTMLElement>) => !event.pointerType || event.pointerType === 'mouse';

export interface HoverZoom {
    /** El thumbnail sobre el que se abrio el panel; null mientras esta cerrado. */
    anchor: HTMLElement | null;
    origin: ZoomOrigin;
    handlers: React.HTMLAttributes<HTMLElement>;
    close: () => void;
}

/**
 * Estado del zoom estilo Mercado Libre: mientras el mouse esta sobre el
 * thumbnail se abre un panel anclado a el, y la posicion del cursor dentro de la
 * imagen chica se traduce al punto que el panel amplia.
 */
export const useHoverZoom = (enabled: boolean): HoverZoom => {
    const [anchor, setAnchor] = useState<HTMLElement | null>(null);
    const [origin, setOrigin] = useState<ZoomOrigin>(CENTER);
    const timerRef = useRef<number | undefined>(undefined);

    const close = useCallback(() => {
        window.clearTimeout(timerRef.current);
        setAnchor(null);
    }, []);

    useEffect(() => () => window.clearTimeout(timerRef.current), []);

    // El panel se posiciona una sola vez contra el thumbnail, asi que cualquier
    // cosa que mueva la pagina lo desalinea. Cerrarlo es mas simple que
    // reposicionarlo en cada frame, y es lo que uno espera al scrollear.
    useEffect(() => {
        if (!anchor) return;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') close();
        };

        window.addEventListener('scroll', close, true);
        window.addEventListener('resize', close);
        window.addEventListener('keydown', onKeyDown);

        return () => {
            window.removeEventListener('scroll', close, true);
            window.removeEventListener('resize', close);
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [anchor, close]);

    const track = (event: React.PointerEvent<HTMLElement>) => {
        const rect = event.currentTarget.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        setOrigin({
            x: clamp01((event.clientX - rect.left) / rect.width),
            y: clamp01((event.clientY - rect.top) / rect.height),
        });
    };

    const handlers: React.HTMLAttributes<HTMLElement> = enabled ? {
        onPointerEnter: (event) => {
            if (!isMousePointer(event)) return;
            const target = event.currentTarget as HTMLElement;
            track(event);
            window.clearTimeout(timerRef.current);
            timerRef.current = window.setTimeout(() => setAnchor(target), OPEN_DELAY);
        },
        onPointerMove: (event) => {
            if (!isMousePointer(event)) return;
            track(event);
        },
        onPointerLeave: close,
        onPointerDown: close,
    } : {};

    return {anchor, origin, handlers, close};
};

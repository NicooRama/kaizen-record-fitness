import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {Text} from '@consus/react-ui';
import type {ZoomOrigin} from './useHoverZoom';

/** Separacion entre el thumbnail y el panel. */
const GAP = 12;
/** Aire minimo contra el borde de la ventana. */
const MARGIN = 8;
const MAX_SIDE = 320;
/** Lo que el panel suma alrededor de la imagen: padding, borde y el pie con el
    nombre. Se descuenta del lado para que en ventanas bajas siga entrando entero. */
const CHROME = 44;
const ZOOM = 2.4;

export interface ImageZoomProps {
    /** Thumbnail al que se ancla el panel. */
    anchor: HTMLElement;
    src: string;
    name: string;
    origin: ZoomOrigin;
    onError?: () => void;
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max));

/**
 * Traduce el punto del cursor (0..1 sobre el thumbnail) al `transform-origin`
 * que hay que usar para ampliar ese mismo punto.
 *
 * `object-contain` deja franjas vacías en un eje salvo que la foto sea cuadrada,
 * y `scale()` fija el origen: si cae en el borde de la foto, la mitad del panel
 * queda mostrando fondo. Con `margin` = franja vacía de ese eje (en fracción del
 * lado del panel), el recorte visible arranca en `origin * (1 - 1/ZOOM)` y mide
 * `1/ZOOM`, así que exigir que entre dentro de la foto acota el origen al rango
 * de abajo. Si la foto es tan alargada que ni ampliada llega a cubrir el panel,
 * el rango se degenera y el eje queda fijo en su centro.
 */
const focusRange = (margin: number) => {
    const span = 1 - 1 / ZOOM;
    const min = margin / span;
    const max = (1 - margin - 1 / ZOOM) / span;
    return max > min ? {min, max} : {min: (min + max) / 2, max: (min + max) / 2};
};

const focusOn = (position: number, margin: number) => {
    const {min, max} = focusRange(margin);
    return min + position * (max - min);
};

/**
 * Panel flotante que amplía la imagen siguiendo el cursor, al
 * estilo del zoom de Mercado Libre (el mismo de stockear). Va en un portal porque los thumbnails viven
 * dentro de cards y filas con `overflow-hidden` que lo recortarian.
 */
export const ImageZoom = ({anchor, src, name, origin, onError}: ImageZoomProps) => {
    const panelRef = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState<{top: number, left: number} | null>(null);
    const [visible, setVisible] = useState(false);
    // Proporción real de la foto: define cuánta franja vacía deja `object-contain`
    // y, con eso, hasta dónde puede llegar el zoom sin mostrar fondo (ver `focusRange`).
    const [aspect, setAspect] = useState(1);
    const [side] = useState(() => Math.min(
        MAX_SIDE,
        window.innerWidth - 2 * MARGIN - CHROME,
        window.innerHeight - 2 * MARGIN - CHROME,
    ));

    // Se mide el panel ya montado en vez de asumir su alto: el pie con el nombre
    // ocupa lo que ocupe la tipografia fluida del tema.
    useLayoutEffect(() => {
        const panel = panelRef.current;
        if (!panel) return;

        const target = anchor.getBoundingClientRect();
        const {width, height} = panel.getBoundingClientRect();

        // A la derecha por defecto, a la izquierda si no entra, y contra el
        // borde como ultimo recurso (thumbnails anchos en ventanas angostas).
        const right = target.right + GAP;
        const left = target.left - GAP - width;
        const fitsRight = right + width <= window.innerWidth - MARGIN;
        const x = fitsRight
            ? right
            : left >= MARGIN
                ? left
                : clamp(target.left, MARGIN, window.innerWidth - MARGIN - width);

        setPosition({
            top: clamp(
                target.top + target.height / 2 - height / 2,
                MARGIN,
                window.innerHeight - MARGIN - height,
            ),
            left: x,
        });
    }, [anchor, side]);

    // La entrada tiene que arrancar en un frame posterior al que fija la
    // posicion, si no el navegador no ve un cambio de estado que transicionar.
    useEffect(() => {
        if (!position) return;
        const frame = requestAnimationFrame(() => setVisible(true));
        return () => cancelAnimationFrame(frame);
    }, [position]);

    const focus = {
        x: focusOn(origin.x, aspect < 1 ? (1 - aspect) / 2 : 0),
        y: focusOn(origin.y, aspect > 1 ? (1 - 1 / aspect) / 2 : 0),
    };

    return createPortal(
        <div ref={panelRef}
             role={'presentation'}
             data-testid={'image-zoom'}
             className={'pointer-events-none fixed z-tooltip flex flex-col gap-xs rounded-xl border border-line-muted bg-surface p-xs shadow-3 transition duration-150 ease-entrance'}
             style={{
                 top: position?.top ?? 0,
                 left: position?.left ?? 0,
                 opacity: visible ? 1 : 0,
                 transform: `scale(${visible ? 1 : 0.96})`,
                 visibility: position ? 'visible' : 'hidden',
             }}>
            <div className={'overflow-hidden rounded-lg bg-surface-sunken'}
                 style={{width: side, height: side}}>
                <img src={src}
                     alt={name}
                     onError={onError}
                     onLoad={(event) => {
                         const {naturalWidth, naturalHeight} = event.currentTarget;
                         if (naturalWidth && naturalHeight) setAspect(naturalWidth / naturalHeight);
                     }}
                     className={'h-full w-full object-contain'}
                     style={{
                         transform: `scale(${ZOOM})`,
                         transformOrigin: `${focus.x * 100}% ${focus.y * 100}%`,
                     }}/>
            </div>
            {name && (
                <div className={'px-xs'} style={{maxWidth: side}}>
                    <Text size={'xs'} className={'truncate text-fg-muted'}>{name}</Text>
                </div>
            )}
        </div>,
        document.body,
    );
};

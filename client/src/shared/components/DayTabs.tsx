import React, {KeyboardEvent, useEffect, useRef, useState} from "react";
import clsx from "clsx";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faChevronLeft, faChevronRight} from "@fortawesome/free-solid-svg-icons";

export interface DayTab {
    id: string;
    label: string;
    /** El nombre completo del día ("Pecho, Hombros y Tríceps"), como tooltip. */
    title?: string;
    count?: number;
}

interface Props {
    tabs: DayTab[];
    value: string;
    onChange: (id: string) => void;
    label: string;
    /** Acción al final de la tira (el "+ Día" del editor). */
    trailing?: React.ReactNode;
    /** El fondo sobre el que va la tira: el degradé de las flechas tiene que fundirse con él. */
    background?: 'canvas' | 'surface';
}

const SCROLL_STEP = 200;

/**
 * Las pestañas de los días de una rutina.
 *
 * No usa el `Tabs` de consus: ese siempre renderiza un panel con padding debajo
 * de la tira, aunque el contenido viva afuera, y deja un hueco. Acá la tira es
 * solo la tira.
 *
 * Si no entran todas, scrollea sin barra (la del sistema se veía como un control
 * más) y lo indica con un degradé y una flecha del lado que sobra; la pestaña
 * activa se trae a la vista sola. El teclado sigue el patrón de tabs: flechas,
 * Inicio y Fin.
 */
export const DayTabs = ({tabs, value, onChange, label, trailing, background = 'canvas'}: Props) => {
    const scroller = useRef<HTMLDivElement>(null);
    const [overflow, setOverflow] = useState({left: false, right: false});

    useEffect(() => {
        const element = scroller.current;
        if (!element) return;
        const update = () => setOverflow({
            left: element.scrollLeft > 1,
            right: element.scrollLeft + element.clientWidth < element.scrollWidth - 1,
        });
        const observer = new ResizeObserver(update);
        observer.observe(element);
        element.addEventListener('scroll', update, {passive: true});
        return () => {
            observer.disconnect();
            element.removeEventListener('scroll', update);
        };
    }, [tabs.length]);

    useEffect(() => {
        scroller.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.scrollIntoView({block: 'nearest', inline: 'nearest'});
    }, [value]);

    const scrollBy = (delta: number) => scroller.current?.scrollBy({left: delta, behavior: 'smooth'});

    const onKeyDown = (event: KeyboardEvent) => {
        const index = tabs.findIndex(tab => tab.id === value);
        const next = {
            ArrowRight: (index + 1) % tabs.length,
            ArrowLeft: (index - 1 + tabs.length) % tabs.length,
            Home: 0,
            End: tabs.length - 1,
        }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        onChange(tabs[next].id);
        scroller.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
    };

    const arrowClassName = 'absolute top-0 z-10 flex h-full w-[40px] cursor-pointer items-center border-0 text-fg-muted hover:text-fg';

    return (
        <div className={'flex items-stretch border-b border-line-muted'}>
            <div className={'relative min-w-0 flex-1'}>
                <div ref={scroller} role={'tablist'} aria-label={label} onKeyDown={onKeyDown}
                     className={'scrollbar-none flex items-stretch gap-xxs overflow-x-auto'}>
                    {tabs.map(tab => {
                        const selected = tab.id === value;
                        return (
                            <button key={tab.id} type={'button'} role={'tab'} aria-selected={selected} tabIndex={selected ? 0 : -1}
                                    title={tab.title} onClick={() => onChange(tab.id)}
                                    className={clsx(
                                        '-mb-px inline-flex h-[44px] flex-none cursor-pointer items-center gap-sm whitespace-nowrap border-0 border-b-2 border-solid bg-transparent px-md text-sm',
                                        selected ? 'border-b-brand font-bold text-fg' : 'border-b-transparent font-semibold text-fg-muted hover:border-b-line hover:text-fg',
                                    )}>
                                {tab.label}
                                {tab.count !== undefined && (
                                    <span className={clsx('min-w-5 rounded-full px-1.5 py-px text-center text-[10px] font-bold',
                                        selected ? 'bg-brand-soft text-brand-fg' : 'bg-surface-sunken text-fg-muted')}>
                                        {tab.count}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>
                {overflow.left && (
                    <button type={'button'} aria-label={'Ver días anteriores'} onClick={() => scrollBy(-SCROLL_STEP)}
                            className={clsx(arrowClassName, 'left-0 justify-start bg-gradient-to-r to-transparent pl-xxs', background === 'canvas' ? 'from-canvas via-canvas/90' : 'from-surface via-surface/90')}>
                        <FontAwesomeIcon icon={faChevronLeft}/>
                    </button>
                )}
                {overflow.right && (
                    <button type={'button'} aria-label={'Ver más días'} onClick={() => scrollBy(SCROLL_STEP)}
                            className={clsx(arrowClassName, 'right-0 justify-end bg-gradient-to-l to-transparent pr-xxs', background === 'canvas' ? 'from-canvas via-canvas/90' : 'from-surface via-surface/90')}>
                        <FontAwesomeIcon icon={faChevronRight}/>
                    </button>
                )}
            </div>
            {trailing && <div className={'flex flex-none items-center pl-sm'}>{trailing}</div>}
        </div>
    );
};

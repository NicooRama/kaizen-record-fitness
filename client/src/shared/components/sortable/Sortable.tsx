import React, {createContext, useContext} from "react";
import {
    closestCenter,
    DndContext,
    DragEndEvent,
    KeyboardSensor,
    PointerSensor,
    TouchSensor,
    useSensor,
    useSensors,
} from "@dnd-kit/core";
import {
    SortableContext,
    sortableKeyboardCoordinates,
    SortingStrategy,
    useSortable,
    verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import {CSS} from "@dnd-kit/utilities";
import clsx from "clsx";

interface SortableListProps {
    ids: string[];
    onMove: (fromId: string, toId: string) => void;
    children: React.ReactNode;
    /** Vertical por defecto; `rectSortingStrategy` para grillas. */
    strategy?: SortingStrategy;
}

/**
 * Una lista reordenable. El arrastre arranca solo desde el `DragHandle` (⋮⋮),
 * así los inputs de adentro siguen funcionando, y anda con mouse, con el dedo
 * (manteniendo apretado un instante, para no pelearse con el scroll) y con
 * teclado (espacio para levantar, flechas para mover).
 *
 * Se pueden anidar: una lista dentro de un ítem de otra arma su propio contexto.
 */
export const SortableList = ({ids, onMove, children, strategy = verticalListSortingStrategy}: SortableListProps) => {
    const sensors = useSensors(
        useSensor(PointerSensor, {activationConstraint: {distance: 4}}),
        useSensor(TouchSensor, {activationConstraint: {delay: 150, tolerance: 6}}),
        useSensor(KeyboardSensor, {coordinateGetter: sortableKeyboardCoordinates}),
    );

    const onDragEnd = ({active, over}: DragEndEvent) => {
        if (over && active.id !== over.id) onMove(String(active.id), String(over.id));
    };

    return (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
            <SortableContext items={ids} strategy={strategy}>
                {children}
            </SortableContext>
        </DndContext>
    );
};

type HandleProps = ReturnType<typeof useSortable>['listeners'] & ReturnType<typeof useSortable>['attributes'];

const HandleContext = createContext<{ props?: HandleProps, setRef?: (node: HTMLElement | null) => void }>({});

interface SortableItemProps {
    id: string;
    children: React.ReactNode;
    className?: string;
}

export const SortableItem = ({id, children, className}: SortableItemProps) => {
    const {attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging} = useSortable({id});

    return (
        <div ref={setNodeRef}
             style={{transform: CSS.Translate.toString(transform), transition}}
             className={clsx(className, isDragging && 'relative z-10 opacity-80 shadow-lg')}>
            <HandleContext.Provider value={{props: {...attributes, ...listeners} as HandleProps, setRef: setActivatorNodeRef}}>
                {children}
            </HandleContext.Provider>
        </div>
    );
};

interface DragHandleProps {
    label: string;
    className?: string;
}

/** El ⋮⋮ desde donde se arrastra el ítem que lo contiene. */
export const DragHandle = ({label, className}: DragHandleProps) => {
    const {props, setRef} = useContext(HandleContext);
    return (
        <button type={'button'} ref={setRef} {...props} aria-label={label}
                className={clsx('flex-none cursor-grab touch-none border-0 bg-transparent px-xxs tracking-[-2px] text-fg-subtle active:cursor-grabbing', className)}>
            ⋮⋮
        </button>
    );
};

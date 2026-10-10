import clsx from "clsx";
import {Link} from "react-router-dom";
import {Text} from "@consus/react-ui";
import {Routine} from "../routine.interface";
import {dayName, routineSummary} from "../routine.utils";
import {RoutineBadges} from "./RoutineBadges";

interface Props {
    routine: Routine;
    selected?: boolean;
    /** En escritorio la fila selecciona (y la vista previa muestra la rutina); en móvil abre el detalle. */
    onSelect?: () => void;
    showDays?: boolean;
}

const className = (selected?: boolean) => clsx(
    'flex w-full cursor-pointer flex-col gap-sm rounded-lg border bg-surface px-lg py-md text-left text-fg no-underline',
    selected ? 'border-brand-line shadow-[0_0_0_1px_var(--consus-border-brand)]' : 'border-line-muted hover:border-line',
);

export const RoutineListItem = ({routine, selected, onSelect, showDays}: Props) => {
    const content = <>
        <div className={'flex items-start justify-between gap-sm'}>
            <Text tag={'span'} size={'md'} weight={'semiBold'}>{routine.name}</Text>
            <Text tag={'span'} size={'xs'} color={'subtle'} className={'flex-none tabular-nums'}>{routineSummary(routine, true)}</Text>
        </div>
        <div className={'flex flex-wrap items-center gap-xxs'}>
            <RoutineBadges routine={routine} size={'xs'}/>
        </div>
        {showDays && routine.days.length > 0 && (
            <Text tag={'span'} size={'xs'} color={'muted'}>
                {routine.days.map((day, index) => dayName(day) || `Día ${index + 1}`).join(' · ')}
            </Text>
        )}
    </>;

    if (onSelect) {
        return <button type={'button'} aria-pressed={selected} onClick={onSelect} className={className(selected)}>{content}</button>;
    }
    return <Link to={`/rutinas/${routine._id}`} className={className(selected)}>{content}</Link>;
};

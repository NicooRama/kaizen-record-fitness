import clsx from "clsx";
import {Link} from "react-router-dom";
import {Badge, Text} from "@consus/react-ui";
import {Training} from "../../training.interface";
import {currentWeekIndex, currentWeekProgress, isActive, lastActivity, weeksOf} from "../../training.utils";
import {formatRelativeDate} from "../../../shared/utils/date.utils";

interface Props {
    training: Training;
    selected?: boolean;
    /** En escritorio selecciona (y la vista previa lo muestra); en móvil abre el detalle. */
    onSelect?: () => void;
}

/**
 * Una fila del listado (diseño 3a): nombre, rutina, semana y el avance de la
 * semana actual. Los terminados muestran cuántas semanas tuvieron.
 */
export const TrainingListItem = ({training, selected, onSelect}: Props) => {
    const active = isActive(training);
    const weeks = weeksOf(training).length;
    const progress = currentWeekProgress(training);
    const percentage = progress.total ? Math.round(progress.done / progress.total * 100) : 0;
    const activity = lastActivity(training);
    const weekLine = active ? `Semana ${currentWeekIndex(training) + 1}` : weeks === 1 ? '1 semana' : `${weeks} semanas`;

    const className = clsx(
        'flex w-full cursor-pointer flex-col gap-sm rounded-lg border border-solid bg-surface px-lg py-md text-left text-fg no-underline',
        selected ? 'border-brand-line shadow-[0_0_0_1px_var(--consus-border-brand)]' : 'border-line-muted hover:border-line',
    );

    const content = <>
        <span className={'flex items-start justify-between gap-sm'}>
            <Text tag={'span'} size={'md'} weight={'semiBold'}>{training.name}</Text>
            {active && <Badge intent={'success'} size={'xs'} shape={'rounded'}>En curso</Badge>}
        </span>
        <Text tag={'span'} size={'xs'} color={'muted'}>{[training.routine?.name, weekLine].filter(Boolean).join(' · ')}</Text>
        <span className={'flex items-center gap-sm'}>
            <span className={'h-[4px] flex-1 overflow-hidden rounded-full bg-surface-sunken'}
                  role={'progressbar'} aria-label={'Avance de la semana actual'} aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100}>
                <span className={clsx('block h-full', active ? 'bg-success' : 'bg-line-strong')} style={{width: `${active ? percentage : 100}%`}}/>
            </span>
            {activity && <Text tag={'span'} size={'xxs'} color={'subtle'} className={'flex-none'}>{formatRelativeDate(activity)}</Text>}
        </span>
    </>;

    if (onSelect) {
        return <button type={'button'} aria-pressed={selected} onClick={onSelect} className={className}>{content}</button>;
    }
    return <Link to={`/entrenamientos/${training._id}`} className={className}>{content}</Link>;
};

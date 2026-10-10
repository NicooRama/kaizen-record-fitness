import {useEffect, useRef} from "react";
import clsx from "clsx";
import {Text} from "@consus/react-ui";
import {DayStatus, dayStatus, dayStatusLabel, TrainingWeek} from "../../training.utils";

interface Props {
    weeks: TrainingWeek[];
    value: number;
    currentWeek: number;
    onChange: (weekIndex: number) => void;
}

const dotClassName: Record<DayStatus, string> = {
    done: 'bg-success',
    partial: 'bg-warning',
    empty: 'bg-line',
};

/**
 * Las semanas en una tira horizontal (diseño 2a): cada una con un punto por
 * día que dice si está registrado, en curso o sin registrar. Se ve una semana
 * por vez; la tira scrollea sin barra.
 */
export const WeekStrip = ({weeks, value, currentWeek, onChange}: Props) => {
    const strip = useRef<HTMLDivElement>(null);

    // La semana elegida (al entrar, la actual) siempre a la vista: en móvil entran tres.
    useEffect(() => {
        strip.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.scrollIntoView({block: 'nearest', inline: 'nearest'});
    }, [value]);

    return (
    <div ref={strip} role={'tablist'} aria-label={'Semanas'} className={'scrollbar-none flex gap-sm overflow-x-auto pb-md'}>
        {weeks.map(week => {
            const selected = week.index === value;
            return (
                <button key={week.index} type={'button'} role={'tab'} aria-selected={selected} onClick={() => onChange(week.index)}
                        className={clsx('flex min-w-[112px] flex-none cursor-pointer flex-col gap-[6px] rounded-lg border border-solid px-md py-sm text-left',
                            selected ? 'border-brand-line bg-brand-soft' : 'border-line-muted bg-surface hover:border-line')}>
                    <Text tag={'span'} size={'xs'} weight={'bold'} nowrap className={selected ? 'text-brand-fg' : undefined}>
                        Semana {week.index + 1}{week.index === currentWeek ? ' · actual' : ''}
                    </Text>
                    <span className={'flex gap-xxs'}>
                        {week.days.map(({day}, dayIndex) => {
                            const status = dayStatus(day);
                            return (
                                <span key={day._id || dayIndex} title={`Día ${dayIndex + 1}: ${dayStatusLabel(status)}`}
                                      className={clsx('h-[6px] w-[14px] rounded-[3px]', dotClassName[status])}/>
                            );
                        })}
                    </span>
                </button>
            );
        })}
    </div>
    );
};

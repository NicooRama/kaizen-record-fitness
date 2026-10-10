import clsx from "clsx";
import {Link, useNavigate} from "react-router-dom";
import {Button, Text} from "@consus/react-ui";
import {Training} from "../../trainings/training.interface";
import {useAddWeek} from "../../trainings/training.hooks";
import {lastActivity, weeksOf} from "../../trainings/training.utils";
import {ContinueDayState, continueDays, continueWeekIndex, modifiedLabel, nextDayLabel} from "../home.utils";
import {useIsMobile} from "../../shared/hooks/useIsMobile";

const stateLabel: Record<ContinueDayState, string> = {
    done: 'Hecho',
    next: 'Sigue',
    partial: 'En curso',
    todo: 'Pendiente',
};

const tileClassName: Record<ContinueDayState, string> = {
    done: 'border-line-muted bg-surface hover:border-line',
    next: 'border-brand-line bg-brand-soft',
    partial: 'border-warning-line bg-surface',
    todo: 'border-transparent bg-surface-sunken hover:border-line',
};

const stateClassName: Record<ContinueDayState, string> = {
    done: 'text-success-fg',
    next: 'text-brand-fg',
    partial: 'text-warning-fg',
    todo: 'text-fg-subtle',
};

/**
 * "Continuar": el último entrenamiento modificado con su semana día por día y
 * el botón que lleva directo al próximo día a registrar. Si la semana está
 * completa, el botón agrega la siguiente.
 */
export const ContinueCard = ({training}: { training: Training }) => {
    const navigate = useNavigate();
    const isMobile = useIsMobile();
    const [addWeek, addingWeek] = useAddWeek();

    const days = continueDays(training);
    const next = days.find(day => day.state === 'next');
    const activity = lastActivity(training);
    const weekNumber = continueWeekIndex(training) + 1;

    const onAddWeek = async () => {
        const firstNewDay = training.days.length;
        await addWeek(training);
        navigate(`/entrenamientos/${training._id}/dias/${firstNewDay}`);
    };

    return (
        <section aria-label={'Continuar'} className={'flex flex-col gap-lg rounded-xl border border-solid border-line-muted bg-surface p-xlg shadow-1'}>
            <div className={'flex flex-col gap-xxs'}>
                <div className={'flex flex-wrap items-center gap-sm'}>
                    <Text tag={'span'} size={'xxs'} weight={'bold'} uppercase className={'tracking-[.08em] text-brand-fg'}>Continuar</Text>
                    {activity && <Text tag={'span'} size={'xxs'} color={'subtle'}>· {modifiedLabel(activity)}</Text>}
                </div>
                <Text tag={'span'} size={'lg'} weight={'bold'} className={'leading-[1.2]'}>{training.name}</Text>
                <Text tag={'span'} size={'xs'} color={'muted'}>
                    {[training.routine?.name, weeksOf(training).length > 0 ? `Semana ${weekNumber}` : undefined].filter(Boolean).join(' · ')}
                </Text>
            </div>

            {days.length > 0 && (
                <div className={'grid gap-sm'}
                     style={{gridTemplateColumns: isMobile && days.length > 4 ? 'repeat(auto-fill, minmax(72px, 1fr))' : `repeat(${days.length}, minmax(0, 1fr))`}}>
                    {days.map(day => (
                        <Link key={day.index} to={`/entrenamientos/${training._id}/dias/${day.index}`}
                              aria-label={`${day.label}${day.focus ? ` · ${day.focus}` : ''}: ${stateLabel[day.state]}`}
                              className={clsx('flex min-w-0 flex-col gap-[2px] rounded-md border border-solid px-md py-sm text-fg no-underline', tileClassName[day.state])}>
                            <span className={clsx('text-xxs font-semibold', stateClassName[day.state])}>{stateLabel[day.state]}</span>
                            <span className={'text-xs font-semibold'}>{day.label}</span>
                            {!isMobile && day.focus && (
                                <span title={day.focus} className={'truncate text-xxs text-fg-muted'}>{day.focus}</span>
                            )}
                        </Link>
                    ))}
                </div>
            )}

            <div className={'flex flex-wrap items-center gap-md'}>
                {next ? (
                    <Button intent={'brand'} onClick={() => navigate(`/entrenamientos/${training._id}/dias/${next.index}`)}>
                        {nextDayLabel(training)}
                    </Button>
                ) : (
                    <Button intent={'brand'} loading={addingWeek} onClick={onAddWeek}>
                        Empezar semana {weeksOf(training).length + 1}
                    </Button>
                )}
                <Button variant={'ghost'} intent={'neutral'} onClick={() => navigate(`/entrenamientos/${training._id}`)}>
                    Ver detalle
                </Button>
            </div>
        </section>
    );
};

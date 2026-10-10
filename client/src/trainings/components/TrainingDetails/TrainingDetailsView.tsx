import {useState} from "react";
import clsx from "clsx";
import {Link, useNavigate} from "react-router-dom";
import {Badge, Button, Heading, Modal, PageHeaderBar, Text, TrashButton} from "@consus/react-ui";
import {Training} from "../../training.interface";
import {currentWeekIndex, dayNumberInWeek, dayStatus, nextDayIndex, weekOfDay, weeksOf} from "../../training.utils";
import {routineTypeLabel} from "../../../routines/routine.utils";
import {BackLink} from "../../../shared/components/BackLink";
import {useAddWeek, useRemoveTraining} from "../../training.hooks";
import {WeekStrip} from "./WeekStrip";
import {TrainingDayCard} from "./TrainingDayCard";

/** En la página el encabezado es el PageHeaderBar a todo el ancho; en la vista previa, un bloque dentro de la tarjeta. */
const Header = ({embedded, children}: { embedded?: boolean, children: React.ReactNode }) => embedded
    ? <div className={'flex flex-col gap-md border-b border-line-muted bg-surface px-xlg pt-lg'}>{children}</div>
    : <PageHeaderBar sticky={'never'} className={'pb-0'}><div className={'mx-auto flex w-full max-w-[1080px] flex-col gap-md'}>{children}</div></PageHeaderBar>;

interface Props {
    training: Training;
    /** Dentro del listado (vista previa): sin "volver", título más chico y fondo hundido. */
    embedded?: boolean;
}

/**
 * Detalle de un entrenamiento (diseño 2a): encabezado con la rutina y las
 * acciones, la tira de semanas y los días de la semana elegida.
 */
export const TrainingDetailsView = ({training, embedded}: Props) => {
    const navigate = useNavigate();
    const [addWeek, addingWeek] = useAddWeek();
    const [removeTraining, removing] = useRemoveTraining();
    const [confirming, setConfirming] = useState(false);

    const weeks = weeksOf(training);
    const currentWeek = currentWeekIndex(training);
    const [selectedWeek, setSelectedWeek] = useState(currentWeek);
    const week = weeks[Math.min(selectedWeek, weeks.length - 1)];
    const next = nextDayIndex(training);
    const nextLabel = next === undefined ? undefined
        : `${dayStatus(training.days[next]) === 'partial' ? 'Continuar' : 'Registrar'} Día ${dayNumberInWeek(training, next) + 1}`
        + (weekOfDay(training, next) !== currentWeek ? ` · Semana ${weekOfDay(training, next) + 1}` : '');

    const onAddWeek = async () => {
        await addWeek(training);
        setSelectedWeek(weeks.length);
    };

    return (
        <div className={clsx('flex flex-col', embedded ? 'bg-surface-sunken' : '')}>
            <Header embedded={embedded}>
                {!embedded && <BackLink to={'/entrenamientos'}>Entrenamientos</BackLink>}
                <div className={'flex flex-wrap items-start justify-between gap-md'}>
                    <div className={'flex min-w-0 flex-col gap-xxs'}>
                        <Heading level={embedded ? 2 : 1} size={embedded ? 'md' : 'xlg'}>{training.name}</Heading>
                        <div className={'flex flex-wrap items-center gap-sm text-xs text-fg-muted'}>
                            <span>Rutina <strong className={'font-semibold text-fg'}>{training.routine?.name}</strong></span>
                            {training.routine?.type && (
                                <Badge intent={'brand'} variant={'outline'} size={'xs'} shape={'rounded'}>{routineTypeLabel(training.routine.type)}</Badge>
                            )}
                            {training.routine?._id && (
                                <Link to={`/rutinas/${training.routine._id}`} className={'font-semibold text-brand-fg no-underline hover:underline'}>Ver rutina</Link>
                            )}
                        </div>
                    </div>
                    <div className={'flex flex-wrap items-center gap-sm'}>
                        {embedded && (
                            <Button variant={'ghost'} intent={'neutral'} size={'sm'} onClick={() => navigate(`/entrenamientos/${training._id}`)}>
                                Abrir
                            </Button>
                        )}
                        <Button variant={next === undefined ? 'solid' : 'outline'} intent={next === undefined ? 'brand' : 'neutral'}
                                size={'sm'} loading={addingWeek} onClick={onAddWeek}>
                            + Semana
                        </Button>
                        {nextLabel && (
                            <Button intent={'brand'} size={'sm'} onClick={() => navigate(`/entrenamientos/${training._id}/dias/${next}`)}>
                                {nextLabel}
                            </Button>
                        )}
                        {!embedded && <TrashButton variant={'ghost'} mini aria-label={'Eliminar entrenamiento'} onClick={() => setConfirming(true)}/>}
                    </div>
                </div>
                {weeks.length > 0
                    ? <WeekStrip weeks={weeks} value={week.index} currentWeek={currentWeek} onChange={setSelectedWeek}/>
                    : <div className={'pb-md'}/>}
            </Header>

            <div className={clsx('flex flex-col gap-lg pt-lg', embedded ? 'px-xlg pb-xlg' : 'mx-auto w-full max-w-[1080px] pb-x1')}>
                {!week && <Text size={'sm'} color={'subtle'}>Todavía no tiene semanas. Agregá una para empezar.</Text>}
                {week?.days.map(({day, index}, dayNumber) => (
                    <TrainingDayCard key={day._id || index} training={training} day={day} dayIndex={index} dayNumber={dayNumber}/>
                ))}
            </div>

            <Modal open={confirming}
                   onClose={() => setConfirming(false)}
                   size={'sm'}
                   title={'¿Eliminar el entrenamiento?'}
                   description={`"${training.name}" y todo lo que registraste en él se borra. Esto no se puede deshacer.`}
                   footer={<>
                       <Button variant={'ghost'} intent={'neutral'} onClick={() => setConfirming(false)}>Cancelar</Button>
                       <Button intent={'danger'} loading={removing} onClick={() => {
                           // Si falla, el error ya se avisó: el modal se cierra igual.
                           removeTraining(training._id as string).catch(() => undefined).finally(() => setConfirming(false));
                       }}>Eliminar</Button>
                   </>}/>
        </div>
    );
};

import {useMemo, useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import {Badge, Button, EmptyState, Heading, PageContainer, PageHeaderBar, SkeletonSquare, SkeletonText, StickyActionBar, Text} from "@consus/react-ui";
import {Training} from "./training.interface";
import {useExerciseHistories, useTraining} from "./training.hooks";
import {
    dayExercises,
    dayNumberInWeek,
    historyIdOf,
    isExerciseDone,
    previousPerformance,
    weekOfDay,
    weeksOf,
} from "./training.utils";
import {AutosaveStatus, useAutosaveDay} from "./useAutosaveDay";
import {ExerciseRegisterCard, PreviousPerformance} from "./components/TrainingDayRegister/ExerciseRegisterCard";
import {BackLink} from "../shared/components/BackLink";
import {DayTabs} from "../shared/components/DayTabs";
import {dayName, formatSeconds, roundsOf} from "../routines/routine.utils";
import {PageTitle} from "../shared/components/PageTitle";

const statusText: Record<AutosaveStatus, string> = {
    idle: '',
    pending: 'Cambios sin guardar…',
    saving: 'Guardando…',
    saved: 'Guardado',
    queued: 'Sin conexión · guardado en este dispositivo, se envía cuando vuelva la señal',
    error: 'No se pudo guardar · se reintenta con el próximo cambio',
};

const DayRegister = ({training, dayIndex}: { training: Training, dayIndex: number }) => {
    const navigate = useNavigate();
    const {day, update, status, flush} = useAutosaveDay(training._id as string, dayIndex, training.days[dayIndex]);
    const exercises = dayExercises(day);
    const [openId, setOpenId] = useState<string | undefined>(() => exercises.find(exercise => !isExerciseDone(exercise))?._id);

    const historyIds = useMemo(() => [...new Set(exercises.map(historyIdOf).filter((id): id is string => !!id))], [exercises]);
    const histories = useExerciseHistories(historyIds);
    const previous: Record<string, PreviousPerformance | undefined> = useMemo(() => Object.fromEntries(exercises.map(exercise => [
        exercise._id,
        previousPerformance(training, dayIndex, exercise, histories[historyIdOf(exercise) as string]),
    ])), [exercises, training, dayIndex, histories]);

    const week = weeksOf(training)[weekOfDay(training, dayIndex)];
    const doneCount = exercises.filter(isExerciseDone).length;
    const percentage = exercises.length ? Math.round(doneCount / exercises.length * 100) : 0;
    const remaining = exercises.length - doneCount;
    const comparedWith = Object.values(previous).find(Boolean)?.label;
    const isRounds = day.serieType === 'rounds';
    const subtitle = [
        training.routine?.name,
        isRounds ? 'Rondas' : 'Convencional',
        comparedWith ? `comparando con ${comparedWith}` : 'primera vez con estos ejercicios',
    ].filter(Boolean).join(' · ');

    const finish = async () => {
        await flush();
        navigate(`/entrenamientos/${training._id}`);
    };

    const goToDay = async (index: number) => {
        await flush();
        navigate(`/entrenamientos/${training._id}/dias/${index}`, {replace: true});
    };

    return (
        <PageContainer rhythm={'none'} className={'flex flex-1 flex-col'}>
            <PageTitle title={`Registrar día · ${training.name}`}/>
            <PageHeaderBar sticky={'never'} className={'pb-0'}>
                <div className={'mx-auto flex w-full max-w-[1080px] flex-col gap-md'}>
                    <BackLink to={`/entrenamientos/${training._id}`}>{training.name}</BackLink>
                    <div className={'flex flex-wrap items-end justify-between gap-md'}>
                        <div className={'flex flex-col gap-sm'}>
                            <Heading level={1} size={'xlg'}>Semana {weekOfDay(training, dayIndex) + 1} · Día {dayNumberInWeek(training, dayIndex) + 1}</Heading>
                            <Text size={'sm'} color={'muted'}>{subtitle}</Text>
                        </div>
                        <div className={'flex min-w-[200px] items-center gap-md'}>
                            <Text tag={'span'} size={'xs'} color={'muted'} nowrap className={'tabular-nums'}>
                                {doneCount} de {exercises.length} ejercicios
                            </Text>
                            <span className={'h-[6px] min-w-[80px] flex-1 overflow-hidden rounded-full bg-surface-sunken'}
                                  role={'progressbar'} aria-label={'Ejercicios completos'} aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100}>
                                <span className={'block h-full rounded-full bg-success'} style={{width: `${percentage}%`}}/>
                            </span>
                        </div>
                    </div>
                    {week && week.days.length > 1 && (
                        <DayTabs label={'Días de la semana'} background={'surface'} value={String(dayIndex)}
                                 onChange={id => goToDay(Number(id))}
                                 tabs={week.days.map(({day: weekDay, index}, number) => ({
                                     id: String(index),
                                     label: `Día ${number + 1}`,
                                     title: dayName(weekDay) || undefined,
                                 }))}/>
                    )}
                </div>
            </PageHeaderBar>

            <div className={'mx-auto flex w-full max-w-[1080px] flex-1 flex-col gap-md pt-lg pb-x1'}>
                {isRounds && (
                    <Text size={'sm'} color={'muted'}>
                        {[`${roundsOf(day)} rondas`,
                            day.restBetweenExercises ? `${formatSeconds(day.restBetweenExercises)} entre ejercicios` : '',
                            day.restBetweenRounds ? `${formatSeconds(day.restBetweenRounds)} entre rondas` : ''].filter(Boolean).join(' · ')}
                    </Text>
                )}

                {exercises.length === 0 && <EmptyState title={'Este día no tiene ejercicios'}/>}

                {day.exerciseGroups.map((group, groupIndex) => {
                    const isSuperset = group.type === 'superset' && group.exercises.length > 1;
                    const cards = group.exercises.map(exercise => (
                        <ExerciseRegisterCard key={exercise._id} exercise={exercise} previous={previous[exercise._id as string]}
                                              isRounds={isRounds} update={update}
                                              open={openId === exercise._id}
                                              onToggle={() => setOpenId(openId === exercise._id ? undefined : exercise._id)}/>
                    ));
                    if (!isSuperset) return <div key={group._id || groupIndex} className={'flex flex-col gap-md'}>{cards}</div>;
                    return (
                        <div key={group._id || groupIndex} className={'flex flex-col gap-sm rounded-xl border-[1.5px] border-brand-line bg-brand-soft p-md'}>
                            <div className={'flex items-center gap-sm px-xxs'}>
                                <Badge intent={'brand'} variant={'solid'} size={'xs'} shape={'rounded'}>Superserie</Badge>
                                <Text tag={'span'} size={'xs'} color={'muted'}>
                                    Seguidos, sin pausa{group.rest ? ` · descanso ${formatSeconds(group.rest)} al terminar` : ''}
                                </Text>
                            </div>
                            {cards}
                        </div>
                    );
                })}
            </div>

            <StickyActionBar>
                <div className={'mx-auto flex w-full max-w-[1080px] items-center justify-between gap-md'}>
                    <div className={'flex min-w-0 flex-col'}>
                        <Text size={'xs'} color={'muted'}>
                            {remaining === 0 ? 'Día completo' : `Faltan ${remaining} ${remaining === 1 ? 'ejercicio' : 'ejercicios'} · podés seguir después`}
                        </Text>
                        {status !== 'idle' && (
                            <Text size={'xxs'} intent={status === 'error' ? 'danger' : undefined} color={status === 'error' ? undefined : 'subtle'} role={'status'}>
                                {statusText[status]}
                            </Text>
                        )}
                    </div>
                    <Button intent={'brand'} loading={status === 'saving'} onClick={finish}>Terminar día</Button>
                </div>
            </StickyActionBar>
        </PageContainer>
    );
};

/** Registrar un día (diseño 1a). Se guarda solo; "Terminar día" vuelve al entrenamiento. */
export const TrainingDayPage = () => {
    const {id, dayIndex} = useParams();
    const [training, loading] = useTraining(id);
    const index = Number(dayIndex);

    if (loading) {
        return (
            <PageContainer>
                <div className={'mx-auto flex w-full max-w-[1080px] flex-col gap-lg py-xlg'}>
                    <SkeletonText size={'xlg'} width={'35%'}/>
                    {Array.from({length: 4}, (_, i) => <SkeletonSquare key={i} width={'100%'} height={88}/>)}
                </div>
            </PageContainer>
        );
    }

    if (!training || !Number.isInteger(index) || !training.days[index]) {
        return (
            <PageContainer className={'py-xlg'}>
                <BackLink to={training ? `/entrenamientos/${training._id}` : '/entrenamientos'}>{training?.name || 'Entrenamientos'}</BackLink>
                <EmptyState title={'No encontramos ese día'}/>
            </PageContainer>
        );
    }

    // El key reinicia el estado (y el autoguardado) al cambiar de día.
    return <DayRegister key={`${training._id}-${index}`} training={training} dayIndex={index}/>;
};

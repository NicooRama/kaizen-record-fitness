import {useDeferredValue, useMemo, useState} from "react";
import clsx from "clsx";
import {Link, useNavigate, useSearchParams} from "react-router-dom";
import {
    Badge,
    Button,
    Card,
    CardSection,
    EmptyState,
    Heading,
    Input,
    PageContainer,
    PageHeaderBar,
    SearchField,
    SkeletonSquare,
    StickyActionBar,
    Text,
} from "@consus/react-ui";
import {useRoutines} from "../routines/routine.hooks";
import {Routine} from "../routines/routine.interface";
import {dayExercises, dayName, matchesRoutineSearch, routineSummary, routineTypeLabel, serieTypeLabel, setsLine} from "../routines/routine.utils";
import {useCreateTraining} from "./training.hooks";
import {newTraining, suggestedName} from "./training.utils";
import {BackLink} from "../shared/components/BackLink";
import {PageTitle} from "../shared/components/PageTitle";

const RoutineOption = ({routine, selected, onSelect}: { routine: Routine, selected: boolean, onSelect: () => void }) => (
    <button type={'button'} role={'radio'} aria-checked={selected} onClick={onSelect}
            className={clsx('flex cursor-pointer items-start gap-md rounded-lg border border-solid bg-surface p-md text-left',
                selected ? 'border-brand-line shadow-[0_0_0_1px_var(--consus-border-brand)]' : 'border-line-muted hover:border-line')}>
        <span aria-hidden={true}
              className={clsx('mt-[2px] box-border size-[18px] flex-none rounded-full bg-surface',
                  selected ? 'border-[5px] border-solid border-brand' : 'border-[1.5px] border-solid border-line-strong')}/>
        <span className={'flex min-w-0 flex-col gap-xxs'}>
            <Text tag={'span'} size={'sm'} weight={'semiBold'}>{routine.name}</Text>
            <Text tag={'span'} size={'xs'} color={'muted'}>{routineSummary(routine)}</Text>
            <Text tag={'span'} size={'xs'} color={'subtle'}>
                {routine.days.map((day, index) => dayName(day) || `Día ${index + 1}`).join(' · ')}
            </Text>
        </span>
    </button>
);

const RoutinePreview = ({routine}: { routine: Routine }) => (
    <Card padding={'none'} clip>
        <CardSection divider={'bottom'} padding={'none'}>
            <div className={'flex items-center justify-between gap-md px-xlg py-md'}>
                <div className={'flex items-center gap-sm'}>
                    <Text tag={'span'} size={'md'} weight={'bold'}>{routine.name}</Text>
                    <Badge intent={'brand'} variant={'outline'} size={'xs'} shape={'rounded'}>{routineTypeLabel(routine.type)}</Badge>
                </div>
                <Link to={`/rutinas/${routine._id}`} className={'text-sm font-semibold text-brand-fg no-underline hover:underline'}>Ver detalle</Link>
            </div>
        </CardSection>
        <div className={'grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-lg px-xlg py-lg'}>
            {routine.days.map((day, index) => (
                <div key={day._id || index} className={'flex flex-col gap-xxs'}>
                    <Text tag={'span'} size={'sm'} weight={'bold'} className={'border-b border-line-muted pb-xxs'}>
                        Día {index + 1} · {serieTypeLabel(day)}
                    </Text>
                    {dayExercises(day).map((exercise, exerciseIndex) => (
                        <div key={exercise._id || exerciseIndex} className={'flex justify-between gap-md py-[2px]'}>
                            <Text tag={'span'} size={'xs'} className={'min-w-0'}>{exercise.base.name}</Text>
                            <Text tag={'span'} size={'xs'} color={'muted'} className={'flex-none tabular-nums'}>{setsLine(exercise.sets)}</Text>
                        </div>
                    ))}
                </div>
            ))}
        </div>
    </Card>
);

/**
 * Nuevo entrenamiento (diseño 4a): nombre, la rutina como opciones compactas en
 * grilla y la elegida previsualizada abajo. Se crea con la primera semana armada.
 */
export const TrainingFormPage = () => {
    const navigate = useNavigate();
    const [routines, loading] = useRoutines();
    const [createTraining, creating] = useCreateTraining();
    const [searchParams] = useSearchParams();
    const [typedName, setTypedName] = useState<string>();
    const [search, setSearch] = useState('');
    // Desde los atajos de Inicio llega la rutina elegida: `?rutina=<id>`.
    const [routineId, setRoutineId] = useState(() => searchParams.get('rutina') || undefined);
    const [submitted, setSubmitted] = useState(false);
    const deferredSearch = useDeferredValue(search);

    const options = useMemo(() => routines
            .filter(routine => routine.days.length > 0 && matchesRoutineSearch(routine, deferredSearch))
            .sort((a, b) => a.name.localeCompare(b.name)),
        [routines, deferredSearch]);
    const routine = routines.find(item => item._id === routineId);
    // Se propone un nombre a partir de la rutina mientras el usuario no haya escrito el suyo.
    const name = typedName ?? (routine ? suggestedName(routine) : '');

    const selectRoutine = (selected: Routine) => setRoutineId(selected._id);

    const nameError = submitted && !name.trim() ? 'Ingresá un nombre' : undefined;
    const routineError = submitted && !routine;

    const submit = async () => {
        setSubmitted(true);
        if (!name.trim() || !routine) return;
        await createTraining(newTraining(name, routine));
    };

    return (
        <PageContainer rhythm={'none'} className={'flex flex-1 flex-col'}>
            <PageTitle title={'Nuevo entrenamiento'}/>
            <PageHeaderBar sticky={'never'}>
                <div className={'mx-auto flex w-full max-w-[960px] flex-col gap-sm'}>
                    <BackLink to={'/entrenamientos'}>Entrenamientos</BackLink>
                    <Heading level={1} size={'xlg'}>Nuevo entrenamiento</Heading>
                </div>
            </PageHeaderBar>

            <div className={'mx-auto flex w-full max-w-[960px] flex-1 flex-col gap-xlg pt-lg pb-x1'}>
                <Card padding={'lg'}>
                    <Input label={'Nombre'} required value={name} errorText={nameError}
                           helperText={'Conviene incluir objetivo y mes para encontrarlo después.'}
                           onTextChange={setTypedName}/>
                </Card>

                <div className={'flex flex-col gap-md'}>
                    <div className={'flex flex-wrap items-center justify-between gap-md'}>
                        <div className={'flex flex-col gap-[2px]'}>
                            <Heading level={2} size={'md'}>Rutina a seguir</Heading>
                            <Text size={'xs'} color={routineError ? undefined : 'muted'} intent={routineError ? 'danger' : undefined}>
                                {routineError ? 'Elegí una rutina' : 'Cada semana del entrenamiento repite sus días.'}
                            </Text>
                        </div>
                        <SearchField value={search} onChange={setSearch} placeholder={'Buscar rutina'} aria-label={'Buscar rutina'}
                                     className={'flex-[0_1_300px]'} width={'100%'}/>
                    </div>
                    {loading ? (
                        <div className={'grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-sm'}>
                            {Array.from({length: 6}, (_, index) => <SkeletonSquare key={index} width={'100%'} height={88}/>)}
                        </div>
                    ) : routines.length === 0 ? (
                        <EmptyState title={'Todavía no tenés rutinas'}
                                    description={'Un entrenamiento sigue una rutina: armá una primero.'}
                                    action={<Button intent={'brand'} onClick={() => navigate('/rutinas/nueva')}>Nueva rutina</Button>}/>
                    ) : options.length === 0 ? (
                        <EmptyState variant={'plain'} minHeight={120} title={'Ninguna rutina coincide'}/>
                    ) : (
                        <div role={'radiogroup'} aria-label={'Rutina a seguir'} className={'grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-sm'}>
                            {options.map(option => (
                                <RoutineOption key={option._id} routine={option} selected={option._id === routineId} onSelect={() => selectRoutine(option)}/>
                            ))}
                        </div>
                    )}
                </div>

                {routine && <RoutinePreview routine={routine}/>}
            </div>

            <StickyActionBar>
                <div className={'mx-auto flex w-full max-w-[960px] items-center justify-end gap-sm'}>
                    <Button variant={'ghost'} intent={'neutral'} onClick={() => navigate('/entrenamientos')}>Cancelar</Button>
                    <Button intent={'brand'} loading={creating} onClick={submit}>Crear entrenamiento</Button>
                </div>
            </StickyActionBar>
        </PageContainer>
    );
};

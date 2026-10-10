import {useDeferredValue, useMemo, useState} from "react";
import {useNavigate, useSearchParams} from "react-router-dom";
import {
    Button,
    EmptyState,
    Fab,
    PageContainer,
    PageHeaderBar,
    PageHeaderRow,
    PageHeaderTitle,
    SearchField,
    SegmentedControl,
    SkeletonSquare,
    Text,
} from "@consus/react-ui";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faPlus} from "@fortawesome/free-solid-svg-icons";
import {useRoutines} from "./routine.hooks";
import {matchesRoutineSearch} from "./routine.utils";
import {RoutineType} from "./routine.interface";
import {RoutineListItem} from "./components/RoutineListItem";
import {RoutinePreview} from "./components/RoutinePreview";
import {useIsMobile} from "../shared/hooks/useIsMobile";
import {PageTitle} from "../shared/components/PageTitle";

type TypeFilter = 'all' | RoutineType;

const typeOptions: { value: TypeFilter, label: string }[] = [
    {value: 'all', label: 'Todas'},
    {value: 'cyclical', label: 'Cíclicas'},
    {value: 'daily', label: 'Diarias'},
];

const PAGE_SIZE = 10;

/**
 * Listado de rutinas (diseño 4a): lista a la izquierda y vista previa de la
 * elegida a la derecha. En móvil, cada tarjeta resume sus días y abre el detalle.
 */
export const RoutinePage = () => {
    const navigate = useNavigate();
    const isMobile = useIsMobile();
    const [routines, loading] = useRoutines();
    const [searchParams, setSearchParams] = useSearchParams();
    const [selectedId, setSelectedId] = useState<string>();
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

    const search = searchParams.get('q') || '';
    const type = (searchParams.get('tipo') as TypeFilter) || 'all';
    const deferredSearch = useDeferredValue(search);

    const setParam = (key: string, value?: string) => setSearchParams(previous => {
        const next = new URLSearchParams(previous);
        if (value) next.set(key, value); else next.delete(key);
        return next;
    }, {replace: true});

    const filtered = useMemo(() => routines
            .filter(routine => (type === 'all' || routine.type === type) && matchesRoutineSearch(routine, deferredSearch))
            .sort((a, b) => a.name.localeCompare(b.name)),
        [routines, type, deferredSearch]);

    const visible = filtered.slice(0, visibleCount);
    const selected = filtered.find(routine => routine._id === selectedId) || filtered[0];
    const remaining = filtered.length - visible.length;

    return (
        <PageContainer rhythm={'none'}>
            <PageTitle title={'Rutinas'}/>
            <PageHeaderBar>
                <PageHeaderRow align={'center'}>
                    <PageHeaderTitle title={'Rutinas'}/>
                    {!isMobile && (
                        <Button intent={'brand'} size={'sm'} iconStart={<FontAwesomeIcon icon={faPlus}/>} onClick={() => navigate('/rutinas/nueva')}>
                            Nueva rutina
                        </Button>
                    )}
                </PageHeaderRow>
                <PageHeaderRow align={'center'}>
                    <div className={'flex flex-1 flex-wrap items-center gap-md'}>
                        <SearchField value={search} onChange={value => setParam('q', value)}
                                     placeholder={'Buscar por nombre o ejercicio'} aria-label={'Buscar rutinas'}
                                     className={'max-w-[420px] flex-[1_1_280px]'} width={'100%'}/>
                        <SegmentedControl label={'Tipo'} variant={'pill'} size={'sm'} fullWidth={isMobile}
                                          value={type} onChange={value => setParam('tipo', value === 'all' ? undefined : value)}
                                          options={typeOptions}/>
                    </div>
                    {!loading && (
                        <Text size={'xs'} color={'muted'}>
                            {filtered.length === 1 ? '1 rutina' : `${filtered.length} rutinas`} · Nombre A–Z
                        </Text>
                    )}
                </PageHeaderRow>
            </PageHeaderBar>

            <div className={'pt-lg pb-x1'}>
                {loading ? (
                    <div className={'flex flex-col gap-sm'}>
                        {Array.from({length: 6}, (_, index) => <SkeletonSquare key={index} width={'100%'} height={76}/>)}
                    </div>
                ) : filtered.length === 0 ? (
                    <EmptyState
                        title={routines.length === 0 ? 'Todavía no tenés rutinas' : 'Ninguna rutina coincide'}
                        description={routines.length === 0 ? 'Armá la primera para empezar a entrenar con ella.' : 'Probá con otra búsqueda o con otro tipo.'}
                        action={routines.length === 0
                            ? <Button intent={'brand'} onClick={() => navigate('/rutinas/nueva')}>Nueva rutina</Button>
                            : undefined}/>
                ) : (
                    <div className={'flex items-start gap-xlg'}>
                        <div className={'flex min-w-0 flex-1 flex-col gap-sm'}>
                            {visible.map(routine => (
                                <RoutineListItem key={routine._id}
                                                 routine={routine}
                                                 showDays={isMobile}
                                                 selected={!isMobile && routine._id === selected?._id}
                                                 onSelect={isMobile ? undefined : () => setSelectedId(routine._id)}/>
                            ))}
                            {remaining > 0 && (
                                <div className={'flex justify-center pt-sm'}>
                                    <Button variant={'ghost'} size={'sm'} onClick={() => setVisibleCount(count => count + PAGE_SIZE)}>
                                        Ver {Math.min(remaining, PAGE_SIZE)} {Math.min(remaining, PAGE_SIZE) === 1 ? 'rutina' : 'rutinas'} más
                                    </Button>
                                </div>
                            )}
                        </div>
                        {!isMobile && selected && (
                            <div className={'min-w-0 flex-[1.6]'}>
                                <RoutinePreview routine={selected}/>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {isMobile && (
                <Fab floating icon={<FontAwesomeIcon icon={faPlus}/>} aria-label={'Nueva rutina'} onClick={() => navigate('/rutinas/nueva')}/>
            )}
        </PageContainer>
    );
};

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
    SkeletonSquare,
    Text,
} from "@consus/react-ui";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faPlus} from "@fortawesome/free-solid-svg-icons";
import {useTrainings} from "./training.hooks";
import {lastActivity, matchesTrainingSearch} from "./training.utils";
import {TrainingListItem} from "./components/TrainingList/TrainingListItem";
import {TrainingDetailsView} from "./components/TrainingDetails/TrainingDetailsView";
import {useIsMobile} from "../shared/hooks/useIsMobile";
import {PageTitle} from "../shared/components/PageTitle";

const PAGE_SIZE = 10;

const activityTime = (training: Parameters<typeof lastActivity>[0]) => lastActivity(training)?.getTime() ?? 0;

/**
 * Listado de entrenamientos (diseño 3a): una sola búsqueda por nombre y rutina,
 * los más recientes primero, y el elegido previsualizado con el mismo detalle.
 */
export const TrainingPage = () => {
    const navigate = useNavigate();
    const isMobile = useIsMobile();
    const [trainings, loading] = useTrainings();
    const [searchParams, setSearchParams] = useSearchParams();
    const [selectedId, setSelectedId] = useState<string>();
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

    const search = searchParams.get('q') || '';
    const deferredSearch = useDeferredValue(search);

    const filtered = useMemo(() => trainings
            .filter(training => matchesTrainingSearch(training, deferredSearch))
            .sort((a, b) => activityTime(b) - activityTime(a)),
        [trainings, deferredSearch]);

    const visible = filtered.slice(0, visibleCount);
    const selected = filtered.find(training => training._id === selectedId) || filtered[0];
    const remaining = filtered.length - visible.length;

    const setSearch = (value: string) => setSearchParams(previous => {
        const next = new URLSearchParams(previous);
        if (value) next.set('q', value); else next.delete('q');
        return next;
    }, {replace: true});

    return (
        <PageContainer rhythm={'none'}>
            <PageTitle title={'Entrenamientos'}/>
            <PageHeaderBar>
                <PageHeaderRow align={'center'}>
                    <PageHeaderTitle title={'Entrenamientos'}/>
                    {!isMobile && (
                        <Button intent={'brand'} size={'sm'} iconStart={<FontAwesomeIcon icon={faPlus}/>} onClick={() => navigate('/entrenamientos/nuevo')}>
                            Nuevo entrenamiento
                        </Button>
                    )}
                </PageHeaderRow>
                <PageHeaderRow align={'center'}>
                    <SearchField value={search} onChange={setSearch} placeholder={'Buscar por nombre o rutina'} aria-label={'Buscar entrenamientos'}
                                 className={'max-w-[420px] flex-[1_1_280px]'} width={'100%'}/>
                    {!loading && (
                        <Text size={'xs'} color={'muted'}>
                            {filtered.length === 1 ? '1 entrenamiento' : `${filtered.length} entrenamientos`} · Más recientes
                        </Text>
                    )}
                </PageHeaderRow>
            </PageHeaderBar>

            <div className={'pt-lg pb-x1'}>
                {loading ? (
                    <div className={'flex flex-col gap-sm'}>
                        {Array.from({length: 6}, (_, index) => <SkeletonSquare key={index} width={'100%'} height={84}/>)}
                    </div>
                ) : filtered.length === 0 ? (
                    <EmptyState
                        title={trainings.length === 0 ? 'Todavía no tenés entrenamientos' : 'Ningún entrenamiento coincide'}
                        description={trainings.length === 0 ? 'Elegí una rutina y empezá a registrar tus series.' : 'Probá con otra búsqueda.'}
                        action={trainings.length === 0
                            ? <Button intent={'brand'} onClick={() => navigate('/entrenamientos/nuevo')}>Nuevo entrenamiento</Button>
                            : undefined}/>
                ) : (
                    <div className={'flex items-start gap-xlg'}>
                        <div className={'flex min-w-0 flex-1 flex-col gap-sm'}>
                            {visible.map(training => (
                                <TrainingListItem key={training._id}
                                                  training={training}
                                                  selected={!isMobile && training._id === selected?._id}
                                                  onSelect={isMobile ? undefined : () => setSelectedId(training._id)}/>
                            ))}
                            {remaining > 0 && (
                                <div className={'flex justify-center pt-sm'}>
                                    <Button variant={'ghost'} size={'sm'} onClick={() => setVisibleCount(count => count + PAGE_SIZE)}>
                                        Ver {Math.min(remaining, PAGE_SIZE)} más
                                    </Button>
                                </div>
                            )}
                        </div>
                        {!isMobile && selected && (
                            <div className={'sticky top-lg min-w-0 flex-[1.7] overflow-hidden rounded-xl border border-line-muted shadow-sm'}>
                                <TrainingDetailsView key={selected._id} training={selected} embedded/>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {isMobile && (
                <Fab floating icon={<FontAwesomeIcon icon={faPlus}/>} aria-label={'Nuevo entrenamiento'} onClick={() => navigate('/entrenamientos/nuevo')}/>
            )}
        </PageContainer>
    );
};

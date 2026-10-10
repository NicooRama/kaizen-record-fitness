import {useDeferredValue, useMemo, useState} from "react";
import {useNavigate} from "react-router-dom";
import {
    AutoGrid,
    Button,
    EmptyState,
    Fab,
    PageContainer,
    PageHeaderBar,
    PageHeaderRow,
    PageHeaderTitle,
    SearchField,
    SegmentedControl,
    Tag,
} from "@consus/react-ui";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faPlus} from "@fortawesome/free-solid-svg-icons";
import {useExercises} from "./exercise.hooks";
import {useStatics} from "../statics/static.hooks";
import {useExerciseListParams} from "./exerciseFilters.hooks";
import {activeFiltersCount, ExerciseFilters, ExerciseSort, filterExercises, sortExercises} from "./exercise.filters";
import {ExerciseCard} from "./components/ExerciseCard/ExerciseCard";
import {ExerciseCardSkeleton} from "./components/ExerciseCard/ExerciseCardSkeleton";
import {ExerciseFiltersDrawer} from "./components/ExerciseFiltersDrawer/ExerciseFiltersDrawer";
import {useIsMobile} from "../shared/hooks/useIsMobile";
import {PageTitle} from "../shared/components/PageTitle";

const pluralExercises = (count: number) => count === 1 ? '1 ejercicio' : `${count} ejercicios`;

/** Los filtros activos como etiquetas quitables, con el nombre del filtro cuando el valor solo no se entiende. */
const activeTags = (filters: ExerciseFilters) => [
    ...(filters.modality ? [{key: 'modality', label: filters.modality, remove: {...filters, modality: undefined}}] : []),
    ...(filters.action ? [{key: 'action', label: `Acción: ${filters.action}`, remove: {...filters, action: undefined}}] : []),
    ...filters.groups.map(value => ({key: `g-${value}`, label: `Grupo: ${value}`, remove: {...filters, groups: filters.groups.filter(v => v !== value)}})),
    ...filters.muscles.map(value => ({key: `m-${value}`, label: value, remove: {...filters, muscles: filters.muscles.filter(v => v !== value)}})),
    ...filters.equipments.map(value => ({key: `e-${value}`, label: value, remove: {...filters, equipments: filters.equipments.filter(v => v !== value)}})),
];

/**
 * Listado de ejercicios (diseño 1a): búsqueda, filtros activos como etiquetas,
 * orden con control segmentado y la grilla de tarjetas.
 */
export const ExercisePage = () => {
    const navigate = useNavigate();
    const isMobile = useIsMobile();
    const [exercises, loading] = useExercises();
    const [statics] = useStatics();
    const {filters, search, sort, setFilters, setSearch, setSort, clearFilters} = useExerciseListParams();
    const [filtersOpen, setFiltersOpen] = useState(false);

    // La búsqueda filtra en cada tecla; diferirla evita que el input se trabe
    // mientras se re-renderiza la grilla.
    const deferredSearch = useDeferredValue(search);
    const visibleExercises = useMemo(
        () => sortExercises(filterExercises(exercises, filters, deferredSearch), sort),
        [exercises, filters, deferredSearch, sort],
    );

    const activeCount = activeFiltersCount(filters);
    const tags = activeTags(filters);
    const isFiltering = activeCount > 0 || !!search;

    const sortOptions: { value: ExerciseSort, label: string }[] = [
        {value: 'az', label: isMobile ? 'A-Z' : 'Nombre A-Z'},
        {value: 'za', label: isMobile ? 'Z-A' : 'Nombre Z-A'},
        {value: 'recent', label: isMobile ? 'Nuevos' : 'Más nuevos'},
    ];

    const subtitle = loading
        ? 'Cargando…'
        : isFiltering
            ? `${pluralExercises(exercises.length)} · ${visibleExercises.length} con los filtros actuales`
            : pluralExercises(exercises.length);

    return (
        <PageContainer rhythm={'none'}>
            <PageTitle title={'Ejercicios'}/>
            <PageHeaderBar>
                <PageHeaderRow align={'end'}>
                    <PageHeaderTitle title={'Ejercicios'} subtitle={subtitle}/>
                    <div className={'flex flex-[1_1_320px] flex-wrap items-center justify-end gap-md'}>
                        <SearchField value={search}
                                     onChange={setSearch}
                                     placeholder={'Buscar por nombre…'}
                                     aria-label={'Buscar ejercicios'}
                                     className={'max-w-[360px] flex-[1_1_220px]'}
                                     width={'100%'}/>
                        <Button variant={'outline'} intent={'neutral'} onClick={() => setFiltersOpen(true)}>
                            {activeCount > 0 ? `Filtros · ${activeCount}` : 'Filtros'}
                        </Button>
                        {!isMobile && (
                            <Button intent={'brand'} iconStart={<FontAwesomeIcon icon={faPlus}/>} onClick={() => navigate('/ejercicios/nuevo')}>
                                Nuevo ejercicio
                            </Button>
                        )}
                    </div>
                </PageHeaderRow>
                <PageHeaderRow>
                    <div className={'flex flex-wrap items-center gap-sm'}>
                        {tags.map(tag => (
                            <Tag key={tag.key} intent={'brand'} variant={'soft'}
                                 onRemove={() => setFilters(tag.remove)} removeLabel={`Quitar filtro ${tag.label}`}>
                                {tag.label}
                            </Tag>
                        ))}
                        {tags.length > 0 && (
                            <Button variant={'link'} intent={'neutral'} size={'sm'} onClick={clearFilters}>Limpiar</Button>
                        )}
                    </div>
                    <SegmentedControl label={'Ordenar ejercicios'} variant={'pill'} size={'sm'}
                                      value={sort} onChange={setSort} options={sortOptions}/>
                </PageHeaderRow>
            </PageHeaderBar>

            <div className={'pt-xlg pb-x1'}>
                {loading ? (
                    <AutoGrid minItemWidth={isMobile ? 150 : 240} gap={'lg'}>
                        {Array.from({length: 8}, (_, index) => <ExerciseCardSkeleton key={index}/>)}
                    </AutoGrid>
                ) : visibleExercises.length === 0 ? (
                    <EmptyState
                        title={isFiltering ? 'Ningún ejercicio coincide' : 'Todavía no hay ejercicios'}
                        description={isFiltering ? 'Probá con otra búsqueda o quitá algún filtro.' : 'Creá el primero para usarlo en tus rutinas.'}
                        action={isFiltering
                            ? <Button variant={'outline'} intent={'neutral'} onClick={() => {
                                clearFilters();
                                setSearch('');
                            }}>Limpiar búsqueda y filtros</Button>
                            : <Button intent={'brand'} onClick={() => navigate('/ejercicios/nuevo')}>Nuevo ejercicio</Button>}
                    />
                ) : (
                    <AutoGrid minItemWidth={isMobile ? 150 : 240} gap={'lg'}>
                        {visibleExercises.map(exercise => <ExerciseCard key={exercise._id} exercise={exercise}/>)}
                    </AutoGrid>
                )}
            </div>

            {isMobile && (
                <Fab floating icon={<FontAwesomeIcon icon={faPlus}/>} aria-label={'Nuevo ejercicio'} onClick={() => navigate('/ejercicios/nuevo')}/>
            )}

            <ExerciseFiltersDrawer key={filtersOpen ? 'open' : 'closed'}
                                   open={filtersOpen}
                                   onClose={() => setFiltersOpen(false)}
                                   exercises={exercises}
                                   statics={statics}
                                   filters={filters}
                                   search={deferredSearch}
                                   onApply={(next) => {
                                       setFilters(next);
                                       setFiltersOpen(false);
                                   }}/>
        </PageContainer>
    );
};

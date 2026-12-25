import {useMemo, useState} from "react";
import clsx from "clsx";
import {Badge, BottomSheet, Button, Card, ChipGroup, Heading, SearchField, Text, ToggleChip} from "@consus/react-ui";
import {Exercise} from "../../../exercises/exercise.interface";
import {matchesSearch} from "../../../exercises/exercise.filters";
import {coverImage, joinNames} from "../../../exercises/exercise.utils";
import {ExerciseThumbnail} from "../../../exercises/components/ExerciseThumbnail/ExerciseThumbnail";

const MAX_RESULTS = 40;

const meta = (exercise: Exercise) => [exercise.group?.name, joinNames(exercise.requiredEquipments)].filter(Boolean).join(' · ');

/** Búsqueda + chips de grupo sobre el catálogo de ejercicios. */
const useCatalogFilter = (exercises: Exercise[]) => {
    const [search, setSearch] = useState('');
    const [group, setGroup] = useState<string>();

    const groups = useMemo(() => [...new Set(exercises.map(exercise => exercise.group?.name).filter((name): name is string => !!name))].sort(), [exercises]);

    const results = useMemo(() => exercises
            .filter(exercise => (!group || exercise.group?.name === group) && matchesSearch(exercise, search))
            .sort((a, b) => a.name.localeCompare(b.name)),
        [exercises, group, search]);

    const filters = (
        <>
            <SearchField value={search} onChange={setSearch} placeholder={'Buscar ejercicio'} aria-label={'Buscar ejercicio'} width={'100%'}/>
            <ChipGroup label={'Grupo muscular'} scrollOnMobile>
                <ToggleChip type={'button'} label={'Todos'} selected={!group} onClick={() => setGroup(undefined)}/>
                {groups.map(name => (
                    <ToggleChip key={name} type={'button'} label={name} selected={group === name} onClick={() => setGroup(group === name ? undefined : name)}/>
                ))}
            </ChipGroup>
        </>
    );

    return {results, filters, isFiltering: !!search || !!group};
};

interface CatalogProps {
    exercises: Exercise[];
    /** Ids de los ejercicios que ya están en el día. */
    inDay: Set<string>;
    onAdd: (exercises: Exercise[]) => void;
}

const ResultsFooter = ({total}: { total: number }) => total > MAX_RESULTS
    ? <Text size={'xxs'} color={'subtle'} className={'pt-sm'}>Mostrando {MAX_RESULTS} de {total}. Buscá para encontrar el resto.</Text>
    : null;

/**
 * Catálogo fijo al costado del editor (escritorio, diseño 1a). "Agregar" suma
 * el ejercicio al final del día; lo que ya está se marca "En el día".
 */
export const ExerciseCatalogPanel = ({exercises, inDay, onAdd}: CatalogProps) => {
    const {results, filters} = useCatalogFilter(exercises);

    return (
        <Card padding={'lg'} className={'sticky top-lg w-[340px] flex-none'}>
            <div className={'flex flex-col gap-md'}>
                <Heading level={2} size={'sm'}>Agregar ejercicios</Heading>
                {filters}
                <div className={'flex max-h-[60vh] flex-col overflow-y-auto'}>
                    {results.slice(0, MAX_RESULTS).map(exercise => (
                        <div key={exercise._id} className={'flex items-center gap-md border-t border-line-muted py-sm'}>
                            <ExerciseThumbnail src={coverImage(exercise)} alt={''} zoomOnHover name={exercise.name} className={'size-[36px] flex-none rounded-md'}/>
                            <div className={'flex min-w-0 flex-1 flex-col'}>
                                <Text tag={'span'} size={'sm'} weight={'semiBold'}>{exercise.name}</Text>
                                <Text tag={'span'} size={'xxs'} color={'subtle'} truncate>{meta(exercise)}</Text>
                            </div>
                            {inDay.has(exercise._id as string)
                                ? <Badge intent={'success'} size={'xs'} shape={'rounded'}>En el día</Badge>
                                : <Button type={'button'} variant={'outline'} size={'sm'} onClick={() => onAdd([exercise])}>Agregar</Button>}
                        </div>
                    ))}
                    {results.length === 0 && <Text size={'sm'} color={'subtle'} className={'py-md'}>Ningún ejercicio coincide.</Text>}
                    <ResultsFooter total={results.length}/>
                </div>
                <Text size={'xxs'} color={'subtle'} leading={'snug'}>
                    Agregar lo suma al final del día. Para ubicarlo en otra posición, arrastralo desde ⋮⋮.
                </Text>
            </div>
        </Card>
    );
};

interface SheetProps extends CatalogProps {
    open: boolean;
    onClose: () => void;
    dayLabel: string;
}

/**
 * El catálogo en móvil: una hoja inferior con selección múltiple. Lo que ya
 * está en el día aparece atenuado y no se puede volver a elegir.
 */
export const ExerciseCatalogSheet = ({open, onClose, dayLabel, exercises, inDay, onAdd}: SheetProps) => {
    const {results, filters} = useCatalogFilter(exercises);
    const [selected, setSelected] = useState<string[]>([]);

    const close = () => {
        setSelected([]);
        onClose();
    };

    const toggle = (id: string) => setSelected(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);

    const confirm = () => {
        onAdd(selected.map(id => exercises.find(exercise => exercise._id === id)).filter((exercise): exercise is Exercise => !!exercise));
        close();
    };

    return (
        <BottomSheet open={open} onClose={close} title={'Agregar ejercicios'}>
            <div className={'flex max-h-[80vh] flex-col'}>
                <div className={'flex flex-col gap-md border-b border-line-muted pb-md'}>
                    <Text size={'xs'} color={'muted'}>A {dayLabel} · se suman al final</Text>
                    {filters}
                </div>
                <div className={'flex-1 overflow-y-auto'}>
                    {results.slice(0, MAX_RESULTS).map(exercise => {
                        const id = exercise._id as string;
                        const already = inDay.has(id);
                        const isSelected = selected.includes(id);
                        return (
                            <button key={id} type={'button'} disabled={already} aria-pressed={isSelected} onClick={() => toggle(id)}
                                    className={clsx('flex min-h-[56px] w-full items-center gap-md border-0 border-b border-solid border-line-muted bg-transparent py-sm text-left',
                                        already ? 'opacity-55' : 'cursor-pointer')}>
                                <ExerciseThumbnail src={coverImage(exercise)} alt={''} zoomOnHover name={exercise.name} className={'size-[40px] flex-none rounded-md'}/>
                                <span className={'flex min-w-0 flex-1 flex-col'}>
                                    <Text tag={'span'} size={'sm'} weight={'semiBold'}>{exercise.name}</Text>
                                    <Text tag={'span'} size={'xxs'} color={'subtle'} truncate>{meta(exercise)}{already ? ' · ya está en el día' : ''}</Text>
                                </span>
                                <span aria-hidden={true}
                                      className={clsx('flex size-[28px] flex-none items-center justify-center rounded-full border-[1.5px] text-sm font-bold text-fg-on-solid',
                                          isSelected ? 'border-brand bg-brand' : already ? 'border-line-strong bg-surface-sunken text-fg-subtle' : 'border-line-strong')}>
                                    {isSelected || already ? '✓' : ''}
                                </span>
                            </button>
                        );
                    })}
                    <ResultsFooter total={results.length}/>
                </div>
                <div className={'flex items-center gap-md border-t border-line-muted pt-md'}>
                    <Text size={'xs'} color={'muted'} className={'flex-1'}>
                        {selected.length === 0 ? 'Elegí uno o varios' : selected.length === 1 ? '1 elegido' : `${selected.length} elegidos`}
                    </Text>
                    <Button type={'button'} intent={'brand'} disabled={selected.length === 0} onClick={confirm}>
                        {selected.length === 1 ? 'Agregar 1 ejercicio' : `Agregar ${selected.length} ejercicios`}
                    </Button>
                </div>
            </div>
        </BottomSheet>
    );
};

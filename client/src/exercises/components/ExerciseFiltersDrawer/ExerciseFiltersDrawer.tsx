import {useMemo, useState} from "react";
import {Button, ChipGroup, Drawer, Overline, SegmentedControl, Text, ToggleChip} from "@consus/react-ui";
import {Exercise} from "../../exercise.interface";
import {Statics} from "../../../statics/static.hooks";
import {Static} from "../../../statics/static.interface";
import {
    activeFiltersCount,
    countForOption,
    emptyFilters,
    ExerciseFacet,
    ExerciseFilters,
    filterExercises,
    toggleValue,
} from "../../exercise.filters";
import {useIsMobile} from "../../../shared/hooks/useIsMobile";

interface Props {
    open: boolean;
    onClose: () => void;
    exercises: Exercise[];
    statics: Statics;
    filters: ExerciseFilters;
    search: string;
    onApply: (filters: ExerciseFilters) => void;
}

const ALL = '__all__';

type MultiFacet = Extract<ExerciseFacet, 'groups' | 'muscles' | 'equipments'>;
type SingleFacet = Extract<ExerciseFacet, 'modality' | 'action'>;

const pluralChosen = (count: number) => count === 0 ? 'Todos' : count === 1 ? '1 elegido' : `${count} elegidos`;

/**
 * Panel lateral de filtros (diseño 2a). Reemplaza al modal: se abre sobre el
 * listado, trabaja sobre un borrador y el pie dice cuántos ejercicios vas a ver
 * antes de aplicar. Cada chip muestra cuántos ejercicios quedarían eligiéndolo.
 */
export const ExerciseFiltersDrawer = ({open, onClose, exercises, statics, filters, search, onApply}: Props) => {
    const isMobile = useIsMobile();
    // El borrador arranca de los filtros aplicados. Quien lo usa lo monta con un
    // `key` que cambia al abrir, así cada apertura empieza de nuevo.
    const [draft, setDraft] = useState<ExerciseFilters>(filters);

    const resultsCount = useMemo(() => filterExercises(exercises, draft, search).length, [exercises, draft, search]);
    const activeCount = activeFiltersCount(draft);

    const singleSection = (facet: SingleFacet, title: string, options: Static[]) => options.length > 0 && (
        <section className={'flex flex-col gap-md'}>
            <Overline>{title}</Overline>
            <SegmentedControl label={title} variant={'pill'} fullWidth
                              value={draft[facet] || ALL}
                              onChange={value => setDraft({...draft, [facet]: value === ALL ? undefined : value})}
                              options={[
                                  {value: ALL, label: 'Todas'},
                                  ...options.map(option => ({value: option.name, label: option.name})),
                              ]}/>
        </section>
    );

    const multiSection = (facet: MultiFacet, title: string, options: Static[]) => options.length > 0 && (
        <section className={'flex flex-col gap-md'}>
            <div className={'flex items-center justify-between gap-sm'}>
                <Overline>{title}</Overline>
                <Text size={'xxs'} color={'subtle'}>{pluralChosen(draft[facet].length)}</Text>
            </div>
            <ChipGroup label={title}>
                {options.map(option => (
                    <ToggleChip key={option._id || option.name}
                                label={option.name}
                                selected={draft[facet].includes(option.name)}
                                count={countForOption(exercises, draft, facet, option.name, search)}
                                onClick={() => setDraft({...draft, [facet]: toggleValue(draft[facet], option.name)})}/>
                ))}
            </ChipGroup>
        </section>
    );

    return (
        <Drawer open={open}
                onClose={onClose}
                width={isMobile ? '100%' : 440}
                title={<span className={'flex flex-col gap-[2px]'}>
                    Filtrar ejercicios
                    <Text tag={'span'} size={'xs'} color={'subtle'} weight={'regular'}>
                        {activeCount === 0 ? 'Sin filtros activos' : activeCount === 1 ? '1 filtro activo' : `${activeCount} filtros activos`}
                    </Text>
                </span>}
                footer={<div className={'flex w-full gap-md'}>
                    <Button variant={'outline'} intent={'neutral'} className={'flex-1'} onClick={() => setDraft(emptyFilters)}>
                        Restablecer
                    </Button>
                    <Button intent={'brand'} className={'flex-[1.4]'} onClick={() => onApply(draft)}>
                        {resultsCount === 1 ? 'Ver 1 ejercicio' : `Ver ${resultsCount} ejercicios`}
                    </Button>
                </div>}>
            <div className={'flex flex-col gap-xlg'}>
                {singleSection('modality', 'Modalidad', statics.modalities)}
                {singleSection('action', 'Acción', statics.actions)}
                {multiSection('groups', 'Grupo', statics.groups)}
                {multiSection('muscles', 'Músculo principal', statics.muscles)}
                {multiSection('equipments', 'Equipamiento', statics.equipments)}
            </div>
        </Drawer>
    );
};

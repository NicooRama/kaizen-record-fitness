import {useMemo, useState} from "react";
import {Button, EmptyState, PageContainer, PageHeaderBar, PageHeaderRow, PageHeaderTitle, Select, SkeletonSquare, Text} from "@consus/react-ui";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faPlus} from "@fortawesome/free-solid-svg-icons";
import {useAllStatics, useRemoveStaticWithUndo, useStaticTypes} from "./staticAdmin.hooks";
import {exercisesUsing, valuesOf} from "./staticAdmin.utils";
import {StaticType} from "./static.interface";
import {useExercises} from "../exercises/exercise.hooks";
import {StaticTypeList} from "./components/StaticTypeList";
import {StaticValuesCard} from "./components/StaticValuesCard";
import {NewStaticTypeModal} from "./components/NewStaticTypeModal";
import {useIsMobile} from "../shared/hooks/useIsMobile";
import {PageTitle} from "../shared/components/PageTitle";

/**
 * Estáticos (diseño 1a): los tipos en una lista compacta con su cantidad de
 * valores y los valores del elegido en columnas. En móvil el tipo se elige con
 * un selector.
 */
export const StaticsPage = () => {
    const isMobile = useIsMobile();
    const [types, loadingTypes] = useStaticTypes();
    const [statics, loadingStatics] = useAllStatics();
    const [exercises] = useExercises();
    const [selected, setSelected] = useState<string>();
    const [creating, setCreating] = useState(false);
    const {pending, remove, undo} = useRemoveStaticWithUndo();

    const sortedTypes = useMemo(() => [...types].sort((a, b) => a.name.localeCompare(b.name, 'es')), [types]);
    const visibleStatics = useMemo(() => statics.filter(staticc => staticc._id !== pending?._id), [statics, pending]);
    const counts = useMemo(() => Object.fromEntries(sortedTypes.map(type => [type.accessor, valuesOf(visibleStatics, type.accessor).length])), [sortedTypes, visibleStatics]);

    const type = sortedTypes.find(item => item.accessor === selected) || sortedTypes[0];
    const values = type ? valuesOf(visibleStatics, type.accessor) : [];
    const loading = loadingTypes || loadingStatics;

    const select = (accessor: string) => setSelected(accessor);

    return (
        <PageContainer rhythm={'none'}>
            <PageTitle title={'Estáticos'}/>
            <PageHeaderBar>
                <PageHeaderRow align={'center'}>
                    <PageHeaderTitle title={'Estáticos'} subtitle={'Los valores que usan ejercicios y rutinas: grupos, músculos, equipos…'}/>
                    <Button variant={'outline'} intent={'neutral'} size={'sm'} iconStart={<FontAwesomeIcon icon={faPlus}/>} onClick={() => setCreating(true)}>
                        {isMobile ? 'Tipo' : 'Nuevo tipo'}
                    </Button>
                </PageHeaderRow>
            </PageHeaderBar>

            <div className={'mx-auto w-full max-w-[1180px] pt-lg pb-x1'}>
                {loading ? (
                    <div className={'flex gap-xlg'}>
                        {!isMobile && <SkeletonSquare width={300} height={420}/>}
                        <SkeletonSquare width={'100%'} height={420}/>
                    </div>
                ) : !type ? (
                    <EmptyState title={'Todavía no hay tipos'} description={'Creá el primero para empezar a cargar valores.'}
                                action={<Button intent={'brand'} onClick={() => setCreating(true)}>Nuevo tipo</Button>}/>
                ) : (
                    <div className={isMobile ? 'flex flex-col gap-lg' : 'flex items-start gap-xlg'}>
                        {isMobile ? (
                            <div className={'flex flex-col gap-xxs'}>
                                <Text tag={'span'} size={'xxs'} weight={'semiBold'} uppercase color={'muted'} className={'tracking-[.06em]'}>Tipo</Text>
                                <Select<StaticType> aria-label={'Tipo'} items={sortedTypes} selected={type}
                                                    render={item => `${item.name} (${counts[item.accessor] || 0})`}
                                                    onChange={item => select(item.accessor)}/>
                            </div>
                        ) : (
                            <StaticTypeList types={sortedTypes} counts={counts} selected={type.accessor} onSelect={select}/>
                        )}
                        <StaticValuesCard key={type.accessor}
                                          type={type}
                                          values={values}
                                          pendingRemoval={pending?.type?.accessor === type.accessor ? pending : undefined}
                                          pendingRemovalUses={pending ? exercisesUsing(exercises, pending) : 0}
                                          onRemove={remove}
                                          onUndo={undo}/>
                    </div>
                )}
            </div>

            <NewStaticTypeModal open={creating} onClose={() => setCreating(false)} onCreated={created => setSelected(created.accessor)}/>
        </PageContainer>
    );
};

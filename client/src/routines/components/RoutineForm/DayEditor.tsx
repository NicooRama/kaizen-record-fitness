import {Fragment, useState} from "react";
import {Alert, Button, EmptyState, Heading, MinusButton, PlusButton, SegmentedControl, Text, TrashButton} from "@consus/react-ui";
import {RoutineDay, SerieType} from "../../routine.interface";
import {roundsOf} from "../../routine.utils";
import {changeSerieType, joinWithNext, moveGroup, setRounds} from "../../routineForm.utils";
import {SortableItem, SortableList} from "../../../shared/components/sortable/Sortable";
import {NumberInput} from "../../../shared/components/form/NumberInput";
import {ExerciseBlockEditor} from "./ExerciseBlockEditor";
import {RoundsMatrix} from "./RoundsMatrix";
import {RoutineExerciseEditor} from "./RoutineExerciseEditor";
import {useIsMobile} from "../../../shared/hooks/useIsMobile";

interface Props {
    /** "Día 1 · Pecho y Hombros": el nombre completo va acá y no en la pestaña, que queda corta. */
    title: string;
    day: RoutineDay;
    onChange: (day: RoutineDay) => void;
    onDuplicate: () => void;
    onRemove?: () => void;
    onOpenCatalog: () => void;
    issues: string[];
    showErrors?: boolean;
}

const serieTypes: { value: SerieType, label: string }[] = [
    {value: 'conventional', label: 'Convencional'},
    {value: 'rounds', label: 'Rondas'},
];

/**
 * La tarjeta de un día: tipo de serie, duplicar y borrar, y los ejercicios.
 * Convencional: bloques reordenables que se unen en superserie con el
 * siguiente. Rondas: la cantidad de vueltas, los descansos y la matriz.
 */
export const DayEditor = ({title, day, onChange, onDuplicate, onRemove, onOpenCatalog, issues, showErrors}: Props) => {
    const isMobile = useIsMobile();
    const isRounds = day.serieType === 'rounds';
    const rounds = roundsOf(day);
    const [confirmingRemove, setConfirmingRemove] = useState(false);

    const remove = () => {
        if (day.exerciseGroups.length === 0 || confirmingRemove) {
            onRemove?.();
            setConfirmingRemove(false);
        } else {
            setConfirmingRemove(true);
        }
    };

    const conventionalBlocks = (
        <SortableList ids={day.exerciseGroups.map(group => group._id as string)} onMove={(fromId, toId) => onChange(moveGroup(day, fromId, toId))}>
            <div className={'flex flex-col gap-sm'}>
                {day.exerciseGroups.map((group, groupIndex) => {
                    const isLast = groupIndex === day.exerciseGroups.length - 1;
                    const isSuperset = group.type === 'superset' && group.exercises.length > 1;
                    return (
                        <Fragment key={group._id}>
                            <SortableItem id={group._id as string}>
                                <ExerciseBlockEditor day={day} onChange={onChange} group={group} groupIndex={groupIndex} showErrors={showErrors}/>
                            </SortableItem>
                            {!isLast && (
                                <div className={'flex justify-center'}>
                                    <Button type={'button'} variant={'ghost'} size={'sm'} onClick={() => onChange(joinWithNext(day, group._id as string))}>
                                        {isSuperset ? '+ Sumar el siguiente a la superserie' : '+ Unir con el siguiente en superserie'}
                                    </Button>
                                </div>
                            )}
                        </Fragment>
                    );
                })}
            </div>
        </SortableList>
    );

    // En móvil la matriz no entra: cada ejercicio va como tarjeta, con una serie por ronda.
    const mobileRoundsBlocks = (
        <SortableList ids={day.exerciseGroups.map(group => group._id as string)} onMove={(fromId, toId) => onChange(moveGroup(day, fromId, toId))}>
            <div className={'flex flex-col gap-sm'}>
                {day.exerciseGroups.map((group, groupIndex) => (
                    <SortableItem key={group._id} id={group._id as string}>
                        <RoutineExerciseEditor day={day} onChange={onChange} exercise={group.exercises[0]} groupId={group._id as string}
                                               label={String(groupIndex + 1)} showRest={false} showErrors={showErrors}/>
                    </SortableItem>
                ))}
            </div>
        </SortableList>
    );

    return (
        <div className={'flex flex-col gap-lg rounded-xl border border-line-muted bg-surface p-lg shadow-sm sm:p-xlg'}>
            <div className={'flex flex-wrap items-center justify-between gap-md'}>
                <Heading level={2} size={'md'} className={'min-w-0'}>{title}</Heading>
                <div className={'flex flex-none items-center gap-xxs'}>
                    <Button type={'button'} variant={'ghost'} intent={'neutral'} size={'sm'} onClick={onDuplicate}>Duplicar día</Button>
                    {onRemove && <TrashButton type={'button'} variant={'ghost'} mini aria-label={'Eliminar el día'} onClick={remove}/>}
                </div>
            </div>
            <div className={'flex flex-col gap-xxs'}>
                <Text tag={'span'} size={'xs'} weight={'semiBold'}>Tipo de serie</Text>
                <SegmentedControl<SerieType> label={'Tipo de serie'} variant={'pill'} size={'sm'} value={day.serieType} className={'w-fit'}
                                             onChange={value => onChange(changeSerieType(day, value))} options={serieTypes}/>
            </div>

            {confirmingRemove && (
                <Alert intent={'warning'} title={'El día tiene ejercicios. ¿Lo eliminás igual?'}
                       actions={<>
                           <Button type={'button'} size={'sm'} variant={'ghost'} intent={'neutral'} onClick={() => setConfirmingRemove(false)}>Cancelar</Button>
                           <Button type={'button'} size={'sm'} intent={'danger'} onClick={remove}>Eliminar día</Button>
                       </>}/>
            )}

            {showErrors && issues.length > 0 && (
                <Alert intent={'danger'} title={'Falta completar este día'}>
                    <ul className={'m-0 pl-lg'}>{issues.map(issue => <li key={issue}>{issue}</li>)}</ul>
                </Alert>
            )}

            {isRounds && (
                <div className={'flex flex-col gap-lg'}>
                    <div className={'rounded-md bg-info-soft px-lg py-md text-sm leading-[1.45] text-info-fg'}>
                        Se hace una serie de cada ejercicio, en orden, y se vuelve a empezar. Cada columna es una vuelta.
                    </div>
                    <div className={'flex flex-wrap items-end gap-lg'}>
                        <div className={'flex flex-col gap-xxs'}>
                            <Text tag={'span'} size={'xs'} weight={'semiBold'}>Rondas</Text>
                            <div className={'flex h-[36px] items-center gap-sm'}>
                                <MinusButton type={'button'} mini variant={'outline'} intent={'neutral'} aria-label={'Una ronda menos'} disabled={rounds <= 1}
                                             onClick={() => onChange(setRounds(day, rounds - 1))}/>
                                <Text tag={'span'} size={'md'} weight={'bold'} className={'min-w-[24px] text-center tabular-nums'}>{rounds}</Text>
                                <PlusButton type={'button'} mini variant={'outline'} intent={'neutral'} aria-label={'Una ronda más'} onClick={() => onChange(setRounds(day, rounds + 1))}/>
                            </div>
                        </div>
                        <div className={'w-[170px]'}>
                            <NumberInput size={'sm'} allowDecimals={false} label={'Descanso entre ejercicios (s)'} value={day.restBetweenExercises}
                                         onChange={restBetweenExercises => onChange({...day, restBetweenExercises})}/>
                        </div>
                        <div className={'w-[170px]'}>
                            <NumberInput size={'sm'} allowDecimals={false} label={'Descanso entre rondas (s)'} value={day.restBetweenRounds}
                                         onChange={restBetweenRounds => onChange({...day, restBetweenRounds})}/>
                        </div>
                    </div>
                </div>
            )}

            {day.exerciseGroups.length === 0
                ? <EmptyState variant={'dashed'} minHeight={160} title={'Este día todavía no tiene ejercicios'}
                              description={isMobile ? 'Tocá "Agregar ejercicios" para elegirlos del catálogo.' : 'Agregalos desde el catálogo de la derecha.'}/>
                : isRounds
                    ? (isMobile ? mobileRoundsBlocks : <RoundsMatrix day={day} onChange={onChange} showErrors={showErrors}/>)
                    : conventionalBlocks}

            {isMobile && (
                <button type={'button'} onClick={onOpenCatalog}
                        className={'flex cursor-pointer flex-col items-center gap-xxs rounded-lg border-[1.5px] border-dashed border-brand-line bg-brand-soft p-lg text-center'}>
                    <Text tag={'span'} size={'md'} weight={'bold'} intent={'brand'}>+ Agregar ejercicios</Text>
                    <Text tag={'span'} size={'xs'} color={'muted'}>Buscá en el catálogo y elegí uno o varios</Text>
                </button>
            )}
        </div>
    );
};

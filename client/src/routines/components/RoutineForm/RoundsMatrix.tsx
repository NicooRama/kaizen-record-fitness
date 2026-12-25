import {Input, Text, TrashButton} from "@consus/react-ui";
import {RoutineDay} from "../../routine.interface";
import {isValidQuantity, roundsOf, unitLongLabel, unitOf} from "../../routine.utils";
import {moveGroup, removeExercise, updateExercise, updateSet} from "../../routineForm.utils";
import {coverImage} from "../../../exercises/exercise.utils";
import {ExerciseThumbnail} from "../../../exercises/components/ExerciseThumbnail/ExerciseThumbnail";
import {DragHandle, SortableItem, SortableList} from "../../../shared/components/sortable/Sortable";
import {NumberInput} from "../../../shared/components/form/NumberInput";

interface Props {
    day: RoutineDay;
    onChange: (day: RoutineDay) => void;
    showErrors?: boolean;
}

const headerClassName = 'text-xxs font-semibold uppercase tracking-[.05em] text-fg-muted';

/**
 * Un día por rondas en escritorio (diseño 1c): filas = ejercicios, columnas =
 * vueltas. Cada celda es la cantidad y los kg de ese ejercicio en esa ronda.
 */
export const RoundsMatrix = ({day, onChange, showErrors}: Props) => {
    const rounds = roundsOf(day);
    const columns = `24px minmax(140px,1fr) 80px repeat(${rounds}, 112px) 32px`;

    return (
        <div className={'overflow-x-auto rounded-lg border border-line-muted'}>
            <div className={'min-w-fit'}>
                <div className={'grid items-end gap-sm bg-surface-sunken px-md py-sm'} style={{gridTemplateColumns: columns}}>
                    <span/>
                    <span className={headerClassName}>Ejercicio</span>
                    <span className={headerClassName}>Tempo</span>
                    {Array.from({length: rounds}, (_, index) => (
                        <div key={index} className={'flex flex-col gap-[2px]'}>
                            <span className={headerClassName}>Ronda {index + 1}</span>
                            <Text tag={'span'} size={'xxs'} color={'subtle'}>cant. · kg</Text>
                        </div>
                    ))}
                    <span/>
                </div>
                <SortableList ids={day.exerciseGroups.map(group => group._id as string)}
                              onMove={(fromId, toId) => onChange(moveGroup(day, fromId, toId))}>
                    {day.exerciseGroups.map(group => {
                        const exercise = group.exercises[0];
                        const id = exercise._id as string;
                        const unit = unitOf(exercise);
                        return (
                            <SortableItem key={group._id} id={group._id as string}>
                                <div className={'grid items-center gap-sm border-t border-line-muted bg-surface px-md py-sm'} style={{gridTemplateColumns: columns}}>
                                    <DragHandle label={`Mover ${exercise.base.name}`}/>
                                    <div className={'flex min-w-0 items-center gap-md'}>
                                        <ExerciseThumbnail src={coverImage(exercise.base)} alt={''} zoomOnHover name={exercise.base.name} className={'size-[36px] flex-none rounded-md'}/>
                                        <div className={'flex min-w-0 flex-col'}>
                                            <Text tag={'span'} size={'sm'} weight={'semiBold'}>{exercise.base.name}</Text>
                                            <Text tag={'span'} size={'xxs'} color={'subtle'}>{unitLongLabel(unit)}</Text>
                                        </div>
                                    </div>
                                    <Input size={'sm'} placeholder={'—'} value={exercise.tempo || ''} aria-label={`Tempo de ${exercise.base.name}`}
                                           onTextChange={tempo => onChange(updateExercise(day, id, {tempo}))}/>
                                    {exercise.sets.map((set, setIndex) => (
                                        <div key={set._id || setIndex} className={'flex gap-xxs'}>
                                            <Input size={'sm'} value={set.quantity} placeholder={unit === 'reps' ? 'ej. 10' : 'ej. 30'}
                                                   aria-label={`Cantidad de ${exercise.base.name} en la ronda ${setIndex + 1}`}
                                                   errorText={showErrors && !isValidQuantity(set.quantity) ? ' ' : undefined}
                                                   onTextChange={quantity => onChange(updateSet(day, id, setIndex, {quantity}))}/>
                                            <NumberInput size={'sm'} value={set.weight} placeholder={'—'}
                                                         aria-label={`Kg de ${exercise.base.name} en la ronda ${setIndex + 1}`}
                                                         onChange={weight => onChange(updateSet(day, id, setIndex, {weight}))}/>
                                        </div>
                                    ))}
                                    <TrashButton type={'button'} variant={'ghost'} mini aria-label={`Quitar ${exercise.base.name}`}
                                                 onClick={() => onChange(removeExercise(day, id))}/>
                                </div>
                            </SortableItem>
                        );
                    })}
                </SortableList>
            </div>
        </div>
    );
};

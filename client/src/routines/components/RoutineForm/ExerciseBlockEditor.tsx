import {Badge, Button, Text} from "@consus/react-ui";
import {ExerciseGroup, RoutineDay} from "../../routine.interface";
import {exerciseLabel} from "../../routine.utils";
import {moveExerciseInGroup, splitGroup, updateGroup} from "../../routineForm.utils";
import {DragHandle, SortableItem, SortableList} from "../../../shared/components/sortable/Sortable";
import {NumberInput} from "../../../shared/components/form/NumberInput";
import {RoutineExerciseEditor} from "./RoutineExerciseEditor";

interface Props {
    day: RoutineDay;
    onChange: (day: RoutineDay) => void;
    group: ExerciseGroup;
    groupIndex: number;
    showErrors?: boolean;
}

/**
 * Un bloque del día. Un ejercicio solo es un bloque normal; una superserie se
 * ve como un recuadro de marca con su descanso al terminar, "Separar", y sus
 * ejercicios reordenables entre sí.
 */
export const ExerciseBlockEditor = ({day, onChange, group, groupIndex, showErrors}: Props) => {
    const groupId = group._id as string;
    const isSuperset = group.type === 'superset' && group.exercises.length > 1;

    if (!isSuperset) {
        const exercise = group.exercises[0];
        return (
            <RoutineExerciseEditor day={day} onChange={onChange} exercise={exercise} groupId={groupId}
                                   label={exerciseLabel(group, groupIndex, 0)} rest={group.rest} showRest showErrors={showErrors}/>
        );
    }

    return (
        <div className={'flex flex-col gap-md rounded-xl border-[1.5px] border-brand-line bg-brand-soft p-md'}>
            <div className={'flex flex-wrap items-center gap-x-md gap-y-sm'}>
                <DragHandle label={`Mover la superserie ${groupIndex + 1}`} className={'text-brand-fg'}/>
                <Badge intent={'brand'} variant={'solid'} size={'xs'} shape={'rounded'}>Superserie</Badge>
                <Text tag={'span'} size={'xs'} color={'muted'} className={'flex-[1_1_160px]'}>Sin descanso entre ejercicios</Text>
                <div className={'flex items-center gap-sm'}>
                    <Text tag={'span'} size={'xs'} color={'muted'}>Descanso al terminar</Text>
                    <div className={'w-[72px]'}>
                        <NumberInput size={'sm'} allowDecimals={false} value={group.rest} aria-label={'Descanso al terminar la superserie, en segundos'}
                                     onChange={rest => onChange(updateGroup(day, groupId, {rest}))}/>
                    </div>
                    <Text tag={'span'} size={'xs'} color={'muted'}>s</Text>
                </div>
                <Button type={'button'} variant={'link'} size={'sm'} onClick={() => onChange(splitGroup(day, groupId))}>Separar</Button>
            </div>
            <SortableList ids={group.exercises.map(exercise => exercise._id as string)}
                          onMove={(fromId, toId) => onChange(moveExerciseInGroup(day, groupId, fromId, toId))}>
                <div className={'flex flex-col gap-md'}>
                    {group.exercises.map((exercise, exerciseIndex) => (
                        <SortableItem key={exercise._id} id={exercise._id as string}>
                            <RoutineExerciseEditor day={day} onChange={onChange} exercise={exercise} groupId={groupId}
                                                   label={exerciseLabel(group, groupIndex, exerciseIndex)}
                                                   showRest={false} showErrors={showErrors}/>
                        </SortableItem>
                    ))}
                </div>
            </SortableList>
        </div>
    );
};

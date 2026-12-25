import {Input, SegmentedControl, Text, TrashButton} from "@consus/react-ui";
import {ExerciseUnit, RoutineDay, RoutineExercise} from "../../routine.interface";
import {unitOf, unitOptions} from "../../routine.utils";
import {addSet, removeExercise, removeSet, updateExercise, updateGroup, updateSet} from "../../routineForm.utils";
import {coverImage, joinNames} from "../../../exercises/exercise.utils";
import {ExerciseThumbnail} from "../../../exercises/components/ExerciseThumbnail/ExerciseThumbnail";
import {DragHandle} from "../../../shared/components/sortable/Sortable";
import {NumberInput} from "../../../shared/components/form/NumberInput";
import {SetsTable} from "./SetsTable";
import {useIsMobile} from "../../../shared/hooks/useIsMobile";

interface Props {
    day: RoutineDay;
    onChange: (day: RoutineDay) => void;
    exercise: RoutineExercise;
    groupId: string;
    label: string;
    /** El descanso es del grupo; dentro de una superserie se edita en el encabezado del bloque. */
    rest?: number | null;
    showRest: boolean;
    /** En rondas las series son las columnas de la matriz, no una tabla propia. */
    showSets?: boolean;
    showErrors?: boolean;
}

/**
 * Un ejercicio en el editor de días: encabezado (⋮⋮, número, miniatura, nombre,
 * unidad y papelera), la tabla de series y al costado tempo, descanso y nota.
 */
export const RoutineExerciseEditor = ({day, onChange, exercise, groupId, label, rest, showRest, showSets = true, showErrors}: Props) => {
    const isMobile = useIsMobile();
    const id = exercise._id as string;
    const unit = unitOf(exercise);
    const meta = [exercise.base.group?.name, joinNames(exercise.base.requiredEquipments)].filter(Boolean).join(' · ');

    const unitControl = (
        <SegmentedControl<ExerciseUnit> label={`Unidad de ${exercise.base.name}`} variant={'pill'} size={'sm'} fullWidth={isMobile}
                                        value={unit} onChange={value => onChange(updateExercise(day, id, {unit: value}))}
                                        options={unitOptions.map(({value, label: optionLabel}) => ({value, label: optionLabel}))}/>
    );

    return (
        <div className={'flex flex-col gap-md rounded-lg border border-line bg-surface px-lg pt-md pb-lg'}>
            <div className={'flex items-center gap-md'}>
                <DragHandle label={`Mover ${exercise.base.name}`}/>
                <Text tag={'span'} size={'xs'} weight={'bold'} color={'muted'} className={'min-w-[26px] flex-none text-center tabular-nums'}>{label}</Text>
                <ExerciseThumbnail src={coverImage(exercise.base)} alt={''} zoomOnHover name={exercise.base.name} className={'size-[40px] flex-none rounded-md'}/>
                <div className={'flex min-w-0 flex-1 flex-col'}>
                    <Text tag={'span'} size={'sm'} weight={'semiBold'}>{exercise.base.name}</Text>
                    {meta && <Text tag={'span'} size={'xxs'} color={'subtle'} truncate>{meta}</Text>}
                </div>
                {!isMobile && unitControl}
                <TrashButton type={'button'} variant={'ghost'} mini aria-label={`Quitar ${exercise.base.name}`}
                             onClick={() => onChange(removeExercise(day, id))}/>
            </div>
            {isMobile && unitControl}

            <div className={'flex flex-wrap items-start gap-x-xlg gap-y-lg'}>
                {showSets && (
                    <SetsTable sets={exercise.sets} unit={unit} exerciseName={exercise.base.name} showErrors={showErrors}
                               onChange={(setIndex, changes) => onChange(updateSet(day, id, setIndex, changes))}
                               onAdd={() => onChange(addSet(day, id))}
                               onRemove={setIndex => onChange(removeSet(day, id, setIndex))}/>
                )}
                <div className={'grid min-w-0 flex-[1_1_220px] grid-cols-[repeat(auto-fill,minmax(110px,1fr))] gap-x-md gap-y-sm'}>
                    <Input size={'sm'} label={'Tempo'} placeholder={'ej. 3-1-1-0'} value={exercise.tempo || ''}
                           onTextChange={tempo => onChange(updateExercise(day, id, {tempo}))}/>
                    {showRest && (
                        <NumberInput size={'sm'} label={'Descanso (s)'} allowDecimals={false} value={rest}
                                     onChange={value => onChange(updateGroup(day, groupId, {rest: value}))}/>
                    )}
                    <div className={'col-span-full'}>
                        <Input size={'sm'} label={'Nota · opcional'} placeholder={'Agarre, variante, cómo progresar…'}
                               value={exercise.description || ''}
                               onTextChange={description => onChange(updateExercise(day, id, {description}))}/>
                    </div>
                </div>
            </div>
        </div>
    );
};

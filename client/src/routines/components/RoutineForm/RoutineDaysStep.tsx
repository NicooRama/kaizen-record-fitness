import {useMemo, useState} from "react";
import {Button} from "@consus/react-ui";
import {Routine, RoutineDay} from "../../routine.interface";
import {dayExercises, dayName, dayTitle} from "../../routine.utils";
import {DayTabs} from "../../../shared/components/DayTabs";
import {addExercises, createDay, duplicateDay, routineIssues} from "../../routineForm.utils";
import {Exercise} from "../../../exercises/exercise.interface";
import {DayEditor} from "./DayEditor";
import {ExerciseCatalogPanel, ExerciseCatalogSheet} from "./ExerciseCatalog";
import {useIsMobile} from "../../../shared/hooks/useIsMobile";

interface Props {
    days: Routine['days'];
    onChange: (days: RoutineDay[]) => void;
    exercises: Exercise[];
    activeDay: number;
    onActiveDayChange: (index: number) => void;
    showErrors?: boolean;
}

/**
 * Paso 2 (diseño 1a): una pestaña por día, el día a la vista y el catálogo fijo
 * a la derecha. En móvil el catálogo se abre en una hoja inferior.
 */
export const RoutineDaysStep = ({days, onChange, exercises, activeDay, onActiveDayChange, showErrors}: Props) => {
    const isMobile = useIsMobile();
    const [catalogOpen, setCatalogOpen] = useState(false);
    const index = Math.min(activeDay, days.length - 1);
    const day = days[index];

    const inDay = useMemo(() => new Set(dayExercises(day).map(exercise => exercise.base?._id).filter((id): id is string => !!id)), [day]);
    const issues = useMemo(() => routineIssues({days} as Routine).filter(issue => issue.dayIndex === index).map(issue => issue.message), [days, index]);

    const updateDay = (next: RoutineDay) => onChange(days.map((item, i) => i === index ? next : item));

    const addDay = () => {
        onChange([...days, createDay()]);
        onActiveDayChange(days.length);
    };

    const duplicate = () => {
        onChange([...days.slice(0, index + 1), duplicateDay(day), ...days.slice(index + 1)]);
        onActiveDayChange(index + 1);
    };

    const remove = () => {
        onChange(days.filter((_, i) => i !== index));
        onActiveDayChange(Math.max(0, index - 1));
    };

    const add = (selected: Exercise[]) => updateDay(addExercises(day, selected));

    return (
        <div className={'flex items-start gap-xlg'}>
            <div className={'flex min-w-0 flex-1 flex-col gap-md'}>
                <DayTabs label={'Días de la rutina'}
                         value={day._id as string}
                         onChange={id => onActiveDayChange(days.findIndex(item => item._id === id))}
                         tabs={days.map((item, i) => ({
                             id: item._id as string,
                             label: `Día ${i + 1}`,
                             title: dayName(item) || undefined,
                             count: dayExercises(item).length,
                         }))}
                         trailing={<Button type={'button'} variant={'ghost'} size={'sm'} onClick={addDay}>+ Día</Button>}/>

                <DayEditor key={day._id}
                           title={dayTitle(day, index)}
                           day={day}
                           onChange={updateDay}
                           onDuplicate={duplicate}
                           onRemove={days.length > 1 ? remove : undefined}
                           onOpenCatalog={() => setCatalogOpen(true)}
                           issues={issues}
                           showErrors={showErrors}/>
            </div>

            {isMobile
                ? <ExerciseCatalogSheet open={catalogOpen} onClose={() => setCatalogOpen(false)} dayLabel={`Día ${index + 1}`}
                                        exercises={exercises} inDay={inDay} onAdd={add}/>
                : <ExerciseCatalogPanel exercises={exercises} inDay={inDay} onAdd={add}/>}
        </div>
    );
};

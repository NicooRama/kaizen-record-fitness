import {Badge, EmptyState, Heading, Tag, Text} from "@consus/react-ui";
import {RoutineDay} from "../../routine.interface";
import {dayEquipment, exerciseLabel, formatSeconds, roundsOf} from "../../routine.utils";
import {RoutineExerciseRow} from "./RoutineExerciseRow";

interface Props {
    day: RoutineDay;
    /** "Día 1 · Pecho y Hombros": el nombre completo va acá; la pestaña queda corta. */
    title?: string;
}

/**
 * Un día de la rutina para leer (diseño 3a): el tipo de serie y el equipo que
 * hace falta arriba, y los ejercicios en orden. La superserie se ve como un
 * bloque, con el descanso al terminarla.
 */
export const RoutineDayView = ({day, title}: Props) => {
    const equipment = dayEquipment(day);
    const isRounds = day.serieType === 'rounds';
    const roundsInfo = [
        `${roundsOf(day)} rondas`,
        day.restBetweenExercises ? `${formatSeconds(day.restBetweenExercises)} entre ejercicios` : '',
        day.restBetweenRounds ? `${formatSeconds(day.restBetweenRounds)} entre rondas` : '',
    ].filter(Boolean).join(' · ');

    return (
        <div className={'flex flex-col gap-lg'}>
            {title && <Heading level={2} size={'md'}>{title}</Heading>}
            <div className={'flex flex-wrap items-center gap-sm'}>
                <Text tag={'span'} size={'sm'} weight={'semiBold'}>{isRounds ? 'Rondas' : 'Convencional'}</Text>
                {isRounds && <Text tag={'span'} size={'sm'} color={'muted'}>· {roundsInfo}</Text>}
                {equipment.length > 0 && <>
                    <Text tag={'span'} size={'sm'} color={'subtle'}>· Vas a necesitar</Text>
                    {equipment.map(item => <Tag key={item.name} size={'sm'}>{item.name}</Tag>)}
                </>}
            </div>

            {day.exerciseGroups.length === 0 && <EmptyState variant={'plain'} title={'Este día no tiene ejercicios'}/>}

            {day.exerciseGroups.map((group, groupIndex) => {
                const isSuperset = group.type === 'superset' && group.exercises.length > 1;
                const rows = group.exercises.map((exercise, exerciseIndex) => (
                    <RoutineExerciseRow key={exercise._id || exerciseIndex}
                                        exercise={exercise}
                                        label={exerciseLabel(group, groupIndex, exerciseIndex)}
                                        inSuperset={isSuperset}
                                        rest={isSuperset || isRounds ? undefined : group.rest}/>
                ));

                if (!isSuperset) return <div key={group._id || groupIndex}>{rows}</div>;

                return (
                    <div key={group._id || groupIndex} className={'flex flex-col gap-sm rounded-xl border-[1.5px] border-brand-line bg-brand-soft p-md'}>
                        <div className={'flex items-center gap-sm px-xxs'}>
                            <Badge intent={'brand'} variant={'solid'} size={'xs'} shape={'rounded'}>Superserie</Badge>
                            <Text tag={'span'} size={'xs'} color={'muted'}>
                                Seguidos, sin pausa{group.rest ? ` · descanso ${formatSeconds(group.rest)} al terminar` : ''}
                            </Text>
                        </div>
                        {rows}
                    </div>
                );
            })}
        </div>
    );
};

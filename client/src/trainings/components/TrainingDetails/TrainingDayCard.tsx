import clsx from "clsx";
import {useNavigate} from "react-router-dom";
import {Button, Card, CardSection, Text} from "@consus/react-ui";
import {Training, TrainingDay} from "../../training.interface";
import {dayExercises, dayStatus, dayStatusLabel, valueOf, weightOf} from "../../training.utils";
import {dayName} from "../../../routines/routine.utils";
import {formatNumber} from "../../../shared/utils/number.utils";
import {formatShortDate} from "../../../shared/utils/date.utils";
import {NextSetIcon} from "../NextSetBadge";

interface Props {
    training: Training;
    day: TrainingDay;
    dayIndex: number;
    /** Número de día dentro de la semana (0, 1, …). */
    dayNumber: number;
}

const actionFor = {
    done: {label: 'Editar', variant: 'ghost' as const, intent: 'neutral' as const},
    partial: {label: 'Continuar', variant: 'solid' as const, intent: 'brand' as const},
    empty: {label: 'Registrar', variant: 'outline' as const, intent: 'brand' as const},
};

/**
 * Un día de la semana elegida: su estado y cada ejercicio con las series
 * hechas ("10 × 45"), lo que falta como "—" y la decisión de peso como ícono.
 */
export const TrainingDayCard = ({training, day, dayIndex, dayNumber}: Props) => {
    const navigate = useNavigate();
    const status = dayStatus(day);
    const action = actionFor[status];
    const name = dayName(day);
    const meta = [
        day.serieType === 'rounds' ? 'Rondas' : 'Convencional',
        dayStatusLabel(status),
        day.date ? formatShortDate(day.date) : '',
    ].filter(Boolean).join(' · ');

    return (
        <Card padding={'none'} clip>
            <CardSection divider={'bottom'} padding={'none'}>
                <div className={'flex items-center justify-between gap-md px-lg py-md'}>
                    <div className={'flex min-w-0 flex-wrap items-baseline gap-x-sm'}>
                        <Text tag={'span'} size={'md'} weight={'bold'}>Día {dayNumber + 1}{name ? ` · ${name}` : ''}</Text>
                        <Text tag={'span'} size={'xs'} color={'subtle'}>{meta}</Text>
                    </div>
                    <Button size={'sm'} variant={action.variant} intent={action.intent}
                            onClick={() => navigate(`/entrenamientos/${training._id}/dias/${dayIndex}`)}>
                        {action.label}
                    </Button>
                </div>
            </CardSection>
            {dayExercises(day).map((exercise, index) => (
                <div key={exercise._id || index}
                     className={clsx('flex flex-wrap items-center justify-between gap-x-lg gap-y-sm px-lg py-sm', index > 0 && 'border-t border-line-muted')}>
                    <div className={'flex min-w-0 flex-[1_1_240px] items-center gap-sm'}>
                        <Text tag={'span'} size={'sm'} className={'min-w-0'}>{exercise.base.name}</Text>
                        {status !== 'empty' && <NextSetIcon value={exercise.nextSet}/>}
                    </div>
                    <div className={'flex flex-wrap justify-end gap-xxs'}>
                        {exercise.performedSets.map((set, setIndex) => {
                            const value = valueOf(set);
                            const weight = weightOf(set);
                            const label = value === null ? '—' : weight === null ? `${formatNumber(value)} reps` : `${formatNumber(value)} × ${formatNumber(weight)}`;
                            return (
                                <span key={setIndex}
                                      className={clsx('min-w-[56px] rounded-md px-sm py-[5px] text-center text-xs font-semibold tabular-nums',
                                          value === null ? 'text-fg-subtle' : 'bg-surface-sunken text-fg')}>
                                    {label}
                                </span>
                            );
                        })}
                    </div>
                </div>
            ))}
        </Card>
    );
};

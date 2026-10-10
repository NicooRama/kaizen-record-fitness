import {Link} from "react-router-dom";
import {Text} from "@consus/react-ui";
import {RoutineExercise} from "../../routine.interface";
import {formatSeconds, setsLine, unitOf, unitShortLabel, weightsLine} from "../../routine.utils";
import {coverImage, joinNames} from "../../../exercises/exercise.utils";
import {ExerciseThumbnail} from "../../../exercises/components/ExerciseThumbnail/ExerciseThumbnail";
import {useIsMobile} from "../../../shared/hooks/useIsMobile";

interface Props {
    exercise: RoutineExercise;
    label: string;
    /** Segundos de descanso después del ejercicio; `undefined` dentro de una superserie. */
    rest?: number | null;
    inSuperset?: boolean;
}

const Caption = ({children}: { children: string }) => (
    <Text tag={'span'} size={'xxs'} color={'subtle'} uppercase weight={'semiBold'} className={'tracking-[.05em]'}>{children}</Text>
);

/**
 * Un ejercicio dentro de un día de la rutina: a la izquierda qué es (miniatura,
 * nombre, grupo y equipo, nota); a la derecha las series alineadas — cantidad,
 * kg y ritmo — para leerlas de un vistazo en el gimnasio.
 */
export const RoutineExerciseRow = ({exercise, label, rest, inSuperset}: Props) => {
    const isMobile = useIsMobile();
    const base = exercise.base;
    const meta = [base.group?.name, joinNames(base.requiredEquipments)].filter(Boolean).join(' · ');
    const weights = weightsLine(exercise.sets);
    const rhythm = [
        exercise.tempo ? `Tempo ${exercise.tempo}` : '',
        rest ? `Descanso ${formatSeconds(rest)}` : inSuperset ? 'Sin pausa' : '',
    ].filter(Boolean).join('  ·  ') || '—';

    return (
        <div className={'flex flex-wrap items-center gap-x-lg gap-y-md rounded-lg border border-line-muted bg-surface p-md'}>
            <div className={'flex min-w-0 flex-[1_1_300px] items-center gap-md'}>
                <Text tag={'span'} size={'sm'} weight={'bold'} color={'muted'} className={'min-w-[26px] flex-none text-center tabular-nums'}>{label}</Text>
                <ExerciseThumbnail src={coverImage(base)} alt={''} className={`aspect-[4/3] flex-none rounded-md ${isMobile ? 'w-[64px]' : 'w-[96px]'}`}/>
                <div className={'flex min-w-0 flex-col gap-[2px]'}>
                    {base._id
                        ? <Link to={`/ejercicios/${base._id}`} className={'text-md font-semibold text-fg no-underline hover:underline'}>{base.name}</Link>
                        : <Text size={'md'} weight={'semiBold'}>{base.name}</Text>}
                    {meta && <Text size={'xs'} color={'subtle'}>{meta}</Text>}
                    {exercise.description && <Text size={'xs'} color={'muted'} className={'italic'}>{exercise.description}</Text>}
                </div>
            </div>
            <div className={'grid min-w-0 flex-[1_1_300px] grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-md gap-y-xxs tabular-nums'}>
                <Caption>{unitShortLabel(unitOf(exercise))}</Caption>
                <Text tag={'span'} size={'md'} weight={'semiBold'} className={'tracking-[.02em]'}>{setsLine(exercise.sets)}</Text>
                {weights && <>
                    <Caption>Kg</Caption>
                    <Text tag={'span'} size={'sm'} color={'muted'} className={'tracking-[.02em]'}>{weights}</Text>
                </>}
                <Caption>Ritmo</Caption>
                <Text tag={'span'} size={'xs'} color={'muted'}>{rhythm}</Text>
            </div>
        </div>
    );
};

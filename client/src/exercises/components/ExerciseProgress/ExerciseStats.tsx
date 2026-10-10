import {Card, Stat} from "@consus/react-ui";
import {personalRecord, progressInLast, Session} from "../../exercise.progress";
import {formatDateWithYear, formatRelativeDate} from "../../../shared/utils/date.utils";
import {formatDelta, formatKg, formatNumber} from "../../../shared/utils/number.utils";

interface Props {
    sessions: Session[];
    size?: 'sm' | 'lg';
}

const THREE_MONTHS = 90;

/** Récord personal, último entreno y cuánto subió la carga en los últimos 3 meses. */
export const ExerciseStats = ({sessions, size = 'lg'}: Props) => {
    const record = personalRecord(sessions);
    const last = sessions[sessions.length - 1];
    const progress = progressInLast(sessions, THREE_MONTHS);

    return (
        <Card padding={'lg'}>
            <div className={'grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-lg'}>
                <Stat label={'Récord personal'}
                      size={size}
                      intent={'brand'}
                      value={record ? `${formatKg(record.set.weight)} × ${formatNumber(record.set.value)}` : '—'}
                      hint={record ? formatDateWithYear(record.date) : 'Sin registros'}/>
                <Stat label={'Último entreno'}
                      size={size}
                      value={last ? formatKg(last.maxWeight) : '—'}
                      hint={last ? `${formatRelativeDate(last.date)} · ${last.sets.length} ${last.sets.length === 1 ? 'serie' : 'series'}` : 'Todavía no lo entrenaste'}/>
                <Stat label={'Últimos 3 meses'}
                      size={size}
                      intent={progress && progress.delta > 0 ? 'success' : undefined}
                      value={progress ? `${formatDelta(progress.delta)} kg` : '—'}
                      hint={progress ? `De ${formatNumber(progress.from)} a ${formatKg(progress.to)}` : 'Faltan entrenamientos'}/>
            </div>
        </Card>
    );
};

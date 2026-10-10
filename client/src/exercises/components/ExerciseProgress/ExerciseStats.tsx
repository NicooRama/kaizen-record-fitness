import {Link} from "react-router-dom";
import {Card, Stat} from "@consus/react-ui";
import {BestSet, personalRecord, progressInLast, Session} from "../../exercise.progress";
import {formatDateWithYear, formatRelativeDate} from "../../../shared/utils/date.utils";
import {formatDelta, formatKg, formatNumber} from "../../../shared/utils/number.utils";

interface Props {
    sessions: Session[];
    size?: 'sm' | 'lg';
}

const THREE_MONTHS = 90;

/** El día del entrenamiento donde se hizo el récord; sin el índice del día (server viejo), el entrenamiento. */
const recordUrl = ({session}: BestSet) => {
    if (!session.trainingId) return undefined;
    return session.dayIndex === undefined || session.dayIndex === null
        ? `/entrenamientos/${session.trainingId}`
        : `/entrenamientos/${session.trainingId}/dias/${session.dayIndex}`;
};

/** Peso récord (la serie más pesada de todas), último entreno y cuánto subió la carga en los últimos 3 meses. */
export const ExerciseStats = ({sessions, size = 'lg'}: Props) => {
    const record = personalRecord(sessions);
    const last = sessions[sessions.length - 1];
    const progress = progressInLast(sessions, THREE_MONTHS);
    const url = record ? recordUrl(record) : undefined;

    const recordStat = (
        <Stat label={'Peso récord'}
              size={size}
              intent={'brand'}
              value={record ? `${formatKg(record.set.weight)} × ${formatNumber(record.set.value)}` : '—'}
              hint={record ? `${formatDateWithYear(record.date)}${url ? ' · Ver día →' : ''}` : 'Sin registros'}/>
    );

    return (
        <Card padding={'lg'}>
            <div className={'grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-lg'}>
                {url ? (
                    // Lleva al día en que se hizo el récord. El padding con margen negativo
                    // agranda la zona clickeable sin correr el contenido.
                    <Link to={url} aria-label={`Peso récord: abrir el día del entrenamiento (${formatDateWithYear(record!.date)})`}
                          className={'block rounded-md text-fg no-underline hover:bg-surface-sunken'}
                          style={{margin: -8, padding: 8}}>
                        {recordStat}
                    </Link>
                ) : recordStat}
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

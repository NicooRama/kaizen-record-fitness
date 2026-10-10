import {useMemo, useState} from "react";
import {Card, EmptyState, Heading, SegmentedControl} from "@consus/react-ui";
import {Area, AreaChart, CartesianGrid, ReferenceDot, ResponsiveContainer, Tooltip, XAxis, YAxis} from "recharts";
import {metricValue, ProgressMetric, Session} from "../../exercise.progress";
import {formatShortDate} from "../../../shared/utils/date.utils";
import {formatNumber} from "../../../shared/utils/number.utils";

interface Props {
    sessions: Session[];
}

const metrics: { value: ProgressMetric, label: string, title: string, unit: string }[] = [
    {value: 'weight', label: 'Peso', title: 'Historial de carga', unit: 'kg'},
    {value: 'reps', label: 'Reps', title: 'Historial de repeticiones', unit: 'reps'},
    {value: 'volume', label: 'Volumen', title: 'Historial de volumen', unit: 'kg'},
];

/** Cuántas sesiones entran en el gráfico: las últimas doce, como en el diseño. */
const MAX_POINTS = 12;

/**
 * Gráfico de progreso por sesión. Peso y reps son el máximo de la sesión;
 * volumen es la suma de reps × kg. El mejor punto se marca relleno, con su valor.
 */
export const ExerciseProgressChart = ({sessions}: Props) => {
    const [metric, setMetric] = useState<ProgressMetric>('weight');
    const current = metrics.find(option => option.value === metric) || metrics[0];

    const data = useMemo(() => sessions.slice(-MAX_POINTS).map(session => ({
        id: session.id,
        label: formatShortDate(session.date),
        value: metricValue(session, metric),
    })), [sessions, metric]);

    const best = data.reduce<typeof data[number] | undefined>((max, point) => !max || point.value >= max.value ? point : max, undefined);

    return (
        <Card padding={'lg'}>
            <div className={'flex flex-col gap-lg'}>
                <div className={'flex flex-wrap items-center justify-between gap-md'}>
                    <Heading level={2} size={'sm'}>{current.title}</Heading>
                    <SegmentedControl label={'Métrica'} variant={'pill'} size={'sm'} value={metric} onChange={setMetric}
                                      options={metrics.map(({value, label}) => ({value, label}))}/>
                </div>
                {data.length < 2 ? (
                    <EmptyState variant={'plain'} minHeight={200}
                                title={'Todavía no hay progreso para mostrar'}
                                description={'El gráfico aparece después de registrar el ejercicio en dos entrenamientos.'}/>
                ) : (
                    <div className={'h-[240px] w-full'}>
                        <ResponsiveContainer width={'100%'} height={'100%'}>
                            <AreaChart data={data} margin={{top: 24, right: 12, bottom: 0, left: -12}}>
                                <CartesianGrid vertical={false} stroke={'var(--consus-border-muted)'}/>
                                <XAxis dataKey={'label'} tickLine={false} axisLine={false} interval={'preserveStartEnd'}
                                       tick={{fontSize: 10, fill: 'var(--consus-fg-subtle)'}}/>
                                <YAxis tickLine={false} axisLine={false} domain={['auto', 'auto']} width={48}
                                       tickFormatter={formatNumber}
                                       tick={{fontSize: 11, fill: 'var(--consus-fg-subtle)'}}/>
                                <Tooltip formatter={(value) => [`${formatNumber(Number(value))} ${current.unit}`, current.label]}
                                         contentStyle={{borderRadius: 8, borderColor: 'var(--consus-border-default)', fontSize: 12}}/>
                                <Area type={'linear'} dataKey={'value'}
                                      stroke={'var(--consus-bg-brand-solid)'} strokeWidth={2.5}
                                      fill={'var(--consus-bg-brand-soft)'} fillOpacity={1}
                                      dot={{r: 4, fill: 'var(--consus-bg-surface)', stroke: 'var(--consus-bg-brand-solid)', strokeWidth: 2}}
                                      activeDot={{r: 6}}/>
                                {best && (
                                    <ReferenceDot x={best.label} y={best.value} r={6}
                                                  fill={'var(--consus-bg-brand-solid)'} stroke={'var(--consus-bg-brand-solid)'}
                                                  label={{
                                                      value: `Récord · ${formatNumber(best.value)} ${current.unit}`,
                                                      position: 'top',
                                                      fontSize: 11,
                                                      fontWeight: 700,
                                                      fill: 'var(--consus-fg-brand)',
                                                  }}/>
                                )}
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                )}
            </div>
        </Card>
    );
};

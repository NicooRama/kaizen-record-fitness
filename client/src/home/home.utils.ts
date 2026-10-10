import {Training} from "../trainings/training.interface";
import {Routine} from "../routines/routine.interface";
import {dayName} from "../routines/routine.utils";
import {
    currentWeekIndex,
    dayNumberInWeek,
    dayStatus,
    isActive,
    lastActivity,
    nextDayIndex,
    weekOfDay,
    weeksOf,
} from "../trainings/training.utils";
import {formatRelativeDate, formatShortDate} from "../shared/utils/date.utils";

/**
 * La lógica de la pantalla de Inicio (diseño 1a "Continuar y crear") como
 * funciones puras: qué entrenamiento se continúa, cómo está su semana y qué
 * rutinas se ofrecen como atajo para crear uno nuevo.
 */

const DAY = 24 * 60 * 60 * 1000;

const WEEKDAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** "Jueves 9 de octubre". */
export const formatLongDate = (date: Date) => `${WEEKDAYS[date.getDay()]} ${date.getDate()} de ${MONTHS[date.getMonth()]}`;

const activityTime = (training: Training) => lastActivity(training)?.getTime() ?? 0;

/** Los entrenamientos del más recientemente modificado al más viejo. */
export const byRecentActivity = (trainings: Training[]) => [...trainings].sort((a, b) => activityTime(b) - activityTime(a));

const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

const time = (date: Date) => `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;

/** Cuándo se tocó: "hace 2 días" en las dos últimas semanas, "12 sep" después y con el año si es de otro. */
export const formatUpdated = (date: Date, now: Date = new Date()) => {
    if (now.getTime() - date.getTime() < 14 * DAY) return lowerFirst(formatRelativeDate(date, now));
    return date.getFullYear() === now.getFullYear() ? formatShortDate(date) : `${formatShortDate(date)} ${date.getFullYear()}`;
};

/** "modificado hoy, 08:42", "modificado ayer, 21:10" o "modificado hace 3 días". */
export const modifiedLabel = (date: Date, now: Date = new Date()) => {
    const updated = formatUpdated(date, now);
    return `modificado ${updated}${updated === 'hoy' || updated === 'ayer' ? `, ${time(date)}` : ''}`;
};

/** La semana que muestra "Continuar": la del próximo día a registrar (o la actual si está todo hecho). */
export const continueWeekIndex = (training: Training) => {
    const next = nextDayIndex(training);
    return next === undefined ? currentWeekIndex(training) : weekOfDay(training, next);
};

export type ContinueDayState = 'done' | 'next' | 'partial' | 'todo';

export interface ContinueDay {
    /** El índice global, el de la ruta para registrarlo. */
    index: number;
    label: string;
    focus: string;
    state: ContinueDayState;
}

/** Los días de la semana a continuar: hecho, el que sigue, en curso o pendiente. */
export const continueDays = (training: Training): ContinueDay[] => {
    const week = weeksOf(training)[continueWeekIndex(training)];
    const next = nextDayIndex(training);
    return (week?.days || []).map(({day, index}) => {
        const status = dayStatus(day);
        return {
            index,
            label: `Día ${dayNumberInWeek(training, index) + 1}`,
            focus: dayName(day),
            state: index === next ? 'next' : status === 'done' ? 'done' : status === 'partial' ? 'partial' : 'todo',
        };
    });
};

/** "Registrar Día 3 · Piernas" o "Continuar Día 3 · Piernas" si ya tiene algo cargado. */
export const nextDayLabel = (training: Training) => {
    const next = nextDayIndex(training);
    if (next === undefined) return undefined;
    const day = training.days[next];
    const name = dayName(day);
    return `${dayStatus(day) === 'partial' ? 'Continuar' : 'Registrar'} Día ${dayNumberInWeek(training, next) + 1}${name ? ` · ${name}` : ''}`;
};

const withAnd = (items: string[]) =>
    items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} y ${items[items.length - 1]}`;

/** Qué le falta a la semana a continuar: "falta Día 4", "faltan Día 3 y 4". */
export const missingDaysLabel = (training: Training) => {
    const missing = continueDays(training).filter(day => day.state !== 'done').map(day => day.label.replace('Día ', ''));
    if (missing.length === 0) return undefined;
    return missing.length === 1 ? `falta Día ${missing[0]}` : `faltan Día ${withAnd(missing)}`;
};

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

/**
 * La línea de un entrenamiento en "Modificados recientemente": el que está en
 * curso dice en qué semana va y qué le falta; el resto cuántas semanas tuvo.
 */
export const progressLine = (training: Training, now: Date = new Date()) => {
    const weeks = weeksOf(training);
    if (isActive(training, now)) {
        return [`Semana ${continueWeekIndex(training) + 1}`, missingDaysLabel(training)].filter(Boolean).join(' · ');
    }
    const finished = weeks.length > 0 && nextDayIndex(training) === undefined;
    return finished ? `Finalizado · ${plural(weeks.length, 'semana', 'semanas')}` : plural(weeks.length, 'semana', 'semanas');
};

/**
 * Las rutinas usadas en los últimos entrenamientos, sin repetir: atajos para
 * crear el próximo. Solo las que siguen existiendo (las que se pueden elegir).
 */
export const usedRoutines = (trainings: Training[], routines: Routine[], limit = 3): Routine[] => {
    const byId = new Map(routines.filter(routine => routine.days.length > 0).map(routine => [routine._id, routine]));
    const used: Routine[] = [];
    for (const training of byRecentActivity(trainings)) {
        const routine = training.routine?._id ? byId.get(training.routine._id) : undefined;
        if (routine && !used.includes(routine)) used.push(routine);
        if (used.length === limit) break;
    }
    return used;
};

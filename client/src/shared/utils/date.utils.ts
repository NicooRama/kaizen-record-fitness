const DAY = 24 * 60 * 60 * 1000;

/**
 * Abreviaturas fijas en vez de `Intl`: en es-AR septiembre sale "sept" y con
 * punto, y el diseño usa siempre tres letras ("4 oct", "12 sep").
 */
const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

/** "4 oct". */
export const formatShortDate = (date: Date | string) => {
    const value = new Date(date);
    return `${value.getDate()} ${MONTHS[value.getMonth()]}`;
};

/** "12 sep · 2026". */
export const formatDateWithYear = (date: Date | string) => `${formatShortDate(date)} · ${new Date(date).getFullYear()}`;

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

/** "Hoy", "Ayer", "Hace 2 días", "Hace 3 sem.", "Hace 1 mes"… relativo a `now`. */
export const formatRelativeDate = (date: Date | string, now: Date = new Date()) => {
    const days = Math.floor((startOfDay(now).getTime() - startOfDay(new Date(date)).getTime()) / DAY);
    if (days <= 0) return 'Hoy';
    if (days === 1) return 'Ayer';
    if (days < 14) return `Hace ${days} días`;
    if (days < 30) return `Hace ${Math.floor(days / 7)} sem.`;
    const months = Math.floor(days / 30);
    if (months < 12) return months === 1 ? 'Hace 1 mes' : `Hace ${months} meses`;
    const years = Math.floor(days / 365);
    return years === 1 ? 'Hace 1 año' : `Hace ${years} años`;
};

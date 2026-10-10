const decimal = new Intl.NumberFormat('es-AR', {maximumFractionDigits: 2});

/** 57.5 → "57,5". */
export const formatNumber = (value: number) => decimal.format(value);

/** 57.5 → "57,5 kg". */
export const formatKg = (value: number) => `${formatNumber(value)} kg`;

/** 10 → "+10", -2.5 → "−2,5", 0 → "=". */
export const formatDelta = (value: number) => {
    if (value === 0) return '=';
    return value > 0 ? `+${formatNumber(value)}` : `−${formatNumber(Math.abs(value))}`;
};

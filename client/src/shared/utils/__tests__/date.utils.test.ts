import {formatRelativeDate, formatShortDate} from "../date.utils";

describe('date.utils', () => {
    const now = new Date(2026, 9, 6, 12);

    it.each([
        [new Date(2026, 9, 6, 8), 'Hoy'],
        [new Date(2026, 9, 5, 23), 'Ayer'],
        [new Date(2026, 9, 4), 'Hace 2 días'],
        [new Date(2026, 8, 15), 'Hace 3 sem.'],
        [new Date(2026, 8, 1), 'Hace 1 mes'],
        [new Date(2026, 3, 1), 'Hace 6 meses'],
        [new Date(2024, 9, 1), 'Hace 2 años'],
    ])('formatRelativeDate(%s) = %s', (date, expected) => {
        expect(formatRelativeDate(date, now)).toBe(expected);
    });

    it('formatShortDate usa tres letras sin punto', () => {
        expect(formatShortDate(new Date(2026, 8, 12))).toBe('12 sep');
        expect(formatShortDate(new Date(2026, 9, 4))).toBe('4 oct');
    });
});

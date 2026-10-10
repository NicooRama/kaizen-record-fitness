import type { CSSProperties } from 'react';
import type { SpacingType } from '@consus/react-ui';

/**
 * Helpers de layout de @consus/react-ui ≤ 5.0.7 (`styles/css/box.classes.ts` y
 * `style.utils.ts`). La librería los sigue teniendo pero no los exporta; los usan
 * los contenedores portados de esta carpeta.
 *
 * Token conocido → clase de Tailwind; valor arbitrario → estilo inline. Los
 * nombres de clase van escritos enteros para que el scanner de Tailwind los vea.
 */

export const cx = (...parts: unknown[]): string =>
    parts.filter((p): p is string => typeof p === 'string' && p.length > 0).join(' ');

/** Props de layout compartidas por contenedores y tipografía. */
export interface CommonStyleProps {
    padding?: SpacingType | string | number;
    margin?: SpacingType | string | number;
    spanGridColumn?: boolean;
    right?: boolean;
    center?: boolean;
}

export interface ContainerStyleProps {
    align?: string;
    justify?: string;
    gap?: SpacingType | string | number;
}

const SPACING_STEP: Record<SpacingType, number> = {
    xxs: 1, xs: 2, sm: 3, md: 4, lg: 5, xlg: 6, x1: 7, x2: 8, x3: 9, x4: 10,
};

const isSpacingToken = (value: string): value is SpacingType => value in SPACING_STEP;

/** `"sm"` → `var(--consus-space-3)`, `16` → `16px`, `"50%"` tal cual. */
export function parseMeasure(measure: SpacingType | string | number | undefined): string | undefined {
    if (measure === undefined || measure === null || measure === '') return undefined;
    if (measure === 0) return '0';
    if (!isNaN(Number(measure))) return `${measure}px`;

    const value = String(measure);
    if (value.includes('%')) return value;

    return value
        .split(' ')
        .map((part) => (isSpacingToken(part) ? `var(--consus-space-${SPACING_STEP[part]})` : part))
        .join(' ');
}

export const makeGridLines = (columns: number | string | undefined): string | undefined => {
    if (!columns) return undefined;
    if (typeof columns === 'number') return `repeat(${columns}, 1fr)`;
    return columns;
};

/** Spread que ignora las claves `undefined`, para no pisar defaults. */
export const mergeDefined = <T extends object>(...sources: Array<T | undefined | false>): T => {
    const out: Record<string, unknown> = {};
    for (const source of sources) {
        if (!source) continue;
        for (const [key, value] of Object.entries(source)) {
            if (value !== undefined) out[key] = value;
        }
    }
    return out as T;
};

export const mergeStyles = (...styles: Array<CSSProperties | undefined | false>): CSSProperties =>
    mergeDefined<CSSProperties>(...styles);

export const commonStyle = (
    props: CommonStyleProps,
    defaults: Partial<CommonStyleProps> = {},
): CSSProperties => {
    const { padding, margin, right, center, spanGridColumn } = mergeDefined(defaults, props);

    return {
        padding: parseMeasure(padding),
        margin: center ? '0 auto' : parseMeasure(margin),
        marginLeft: right && !center ? 'auto' : undefined,
        gridColumn: spanGridColumn ? '1 / -1' : undefined,
    };
};

export const containerStyle = (
    props: ContainerStyleProps,
    defaults: Partial<ContainerStyleProps> = {},
): CSSProperties => {
    const { gap, align, justify } = mergeDefined(defaults, props);

    return {
        gap: parseMeasure(gap),
        alignItems: align,
        justifyContent: justify,
    };
};

type ClassMap = Record<string, string>;

const PADDING: ClassMap = {
    xxs: 'p-xxs', xs: 'p-xs', sm: 'p-sm', md: 'p-md', lg: 'p-lg',
    xlg: 'p-xlg', x1: 'p-x1', x2: 'p-x2', x3: 'p-x3', x4: 'p-x4',
};

const MARGIN: ClassMap = {
    xxs: 'm-xxs', xs: 'm-xs', sm: 'm-sm', md: 'm-md', lg: 'm-lg',
    xlg: 'm-xlg', x1: 'm-x1', x2: 'm-x2', x3: 'm-x3', x4: 'm-x4',
};

const GAP: ClassMap = {
    xxs: 'gap-xxs', xs: 'gap-xs', sm: 'gap-sm', md: 'gap-md', lg: 'gap-lg',
    xlg: 'gap-xlg', x1: 'gap-x1', x2: 'gap-x2', x3: 'gap-x3', x4: 'gap-x4',
};

const ROW_GAP: ClassMap = {
    xxs: 'gap-y-xxs', xs: 'gap-y-xs', sm: 'gap-y-sm', md: 'gap-y-md', lg: 'gap-y-lg',
    xlg: 'gap-y-xlg', x1: 'gap-y-x1', x2: 'gap-y-x2', x3: 'gap-y-x3', x4: 'gap-y-x4',
};

const COLUMN_GAP: ClassMap = {
    xxs: 'gap-x-xxs', xs: 'gap-x-xs', sm: 'gap-x-sm', md: 'gap-x-md', lg: 'gap-x-lg',
    xlg: 'gap-x-xlg', x1: 'gap-x-x1', x2: 'gap-x-x2', x3: 'gap-x-x3', x4: 'gap-x-x4',
};

/** Se aceptan los dos vocabularios: el de CSS (`flex-start`) y el de Tailwind (`start`). */
const ALIGN: ClassMap = {
    'flex-start': 'items-start', start: 'items-start', center: 'items-center',
    'flex-end': 'items-end', end: 'items-end', stretch: 'items-stretch', baseline: 'items-baseline',
};

const JUSTIFY: ClassMap = {
    'flex-start': 'justify-start', start: 'justify-start', center: 'justify-center',
    'flex-end': 'justify-end', end: 'justify-end', 'space-between': 'justify-between',
    'space-around': 'justify-around', 'space-evenly': 'justify-evenly', stretch: 'justify-stretch',
};

const DIRECTION: ClassMap = {
    row: 'flex-row', column: 'flex-col', 'row-reverse': 'flex-row-reverse', 'column-reverse': 'flex-col-reverse',
};

const WRAP: ClassMap = { nowrap: 'flex-nowrap', wrap: 'flex-wrap', 'wrap-reverse': 'flex-wrap-reverse' };

const GROW: ClassMap = { 0: 'grow-0', 1: 'grow' };
const SHRINK: ClassMap = { 0: 'shrink-0', 1: 'shrink' };

/** `grid-cols-N` emite `repeat(N, minmax(0, 1fr))`: un hijo ancho no desborda la grilla. */
const COLUMNS: ClassMap = {
    1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4', 5: 'grid-cols-5',
    6: 'grid-cols-6', 7: 'grid-cols-7', 8: 'grid-cols-8', 9: 'grid-cols-9', 10: 'grid-cols-10',
    11: 'grid-cols-11', 12: 'grid-cols-12', none: 'grid-cols-none', subgrid: 'grid-cols-subgrid',
};

const ROWS: ClassMap = {
    1: 'grid-rows-1', 2: 'grid-rows-2', 3: 'grid-rows-3', 4: 'grid-rows-4', 5: 'grid-rows-5',
    6: 'grid-rows-6', 7: 'grid-rows-7', 8: 'grid-rows-8', 9: 'grid-rows-9', 10: 'grid-rows-10',
    11: 'grid-rows-11', 12: 'grid-rows-12', none: 'grid-rows-none', subgrid: 'grid-rows-subgrid',
};

const WIDTH: ClassMap = {
    'fit-content': 'w-fit', fit: 'w-fit', '100%': 'w-full', full: 'w-full',
    auto: 'w-auto', 'max-content': 'w-max', 'min-content': 'w-min',
};

export interface LayoutProps {
    padding?: SpacingType | string | number;
    margin?: SpacingType | string | number;
    gap?: SpacingType | string | number;
    rowGap?: SpacingType | string | number;
    columnGap?: SpacingType | string | number;
    align?: string;
    justify?: string;
    direction?: CSSProperties['flexDirection'];
    wrap?: CSSProperties['flexWrap'];
    grow?: number;
    shrink?: number;
    columns?: number | string;
    rows?: number | string;
    width?: string;
    right?: boolean;
    center?: boolean;
    spanGridColumn?: boolean;
}

export interface LayoutParts {
    className: string;
    /** Solo lo que ninguna clase puede expresar. */
    style: CSSProperties;
}

const lookup = (map: ClassMap, value: unknown): string | undefined =>
    value === undefined || value === null || value === '' ? undefined : map[String(value)];

export const layoutParts = (props: LayoutProps): LayoutParts => {
    const classes: string[] = [];
    const style: Record<string, string | number> = {};

    const resolve = (
        value: unknown,
        map: ClassMap,
        property: string,
        toValue: (value: never) => string | number | undefined = (v) => v,
    ): void => {
        if (value === undefined || value === null || value === '') return;
        const found = lookup(map, value);
        if (found) {
            classes.push(found);
            return;
        }
        const raw = toValue(value as never);
        if (raw !== undefined) style[property] = raw;
    };

    resolve(props.padding, PADDING, 'padding', parseMeasure);

    /* `center` gana sobre `margin`; si el margin cae a inline, los flags caen con él
       porque un margin inline le gana a `mx-auto`. */
    const marginClass = lookup(MARGIN, props.margin);
    const marginInline = props.margin !== undefined && !marginClass;

    if (marginInline) style.margin = parseMeasure(props.margin) as string;
    else if (marginClass && !props.center) classes.push(marginClass);

    if (props.center) {
        if (marginInline) style.marginInline = 'auto';
        else classes.push('mx-auto');
    } else if (props.right) {
        if (marginInline) style.marginInlineStart = 'auto';
        else classes.push('ms-auto');
    }

    if (props.spanGridColumn) classes.push('col-span-full');

    /* Los tres gaps van juntos: o todos por clase, o todos inline. */
    const gaps = [
        [props.gap, GAP, 'gap'],
        [props.rowGap, ROW_GAP, 'rowGap'],
        [props.columnGap, COLUMN_GAP, 'columnGap'],
    ] as const;

    const gapsByClass = gaps.every(([value, map]) => value === undefined || lookup(map, value));

    for (const [value, map, property] of gaps) {
        if (value === undefined) continue;
        if (gapsByClass) classes.push(lookup(map, value) as string);
        else style[property] = parseMeasure(value) as string;
    }

    resolve(props.align, ALIGN, 'alignItems');
    resolve(props.justify, JUSTIFY, 'justifyContent');
    resolve(props.direction, DIRECTION, 'flexDirection');
    resolve(props.wrap, WRAP, 'flexWrap');
    resolve(props.grow, GROW, 'flexGrow');
    resolve(props.shrink, SHRINK, 'flexShrink');
    resolve(props.columns, COLUMNS, 'gridTemplateColumns', makeGridLines);
    resolve(props.rows, ROWS, 'gridTemplateRows', makeGridLines);
    resolve(props.width, WIDTH, 'width');

    return { className: classes.join(' '), style: style as CSSProperties };
};

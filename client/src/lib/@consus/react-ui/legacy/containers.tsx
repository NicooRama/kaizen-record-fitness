import { forwardRef, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from 'react';
import { useIsMobile } from '@consus/react-ui';
import {
    cx,
    layoutParts,
    mergeDefined,
    mergeStyles,
    type CommonStyleProps,
    type ContainerStyleProps,
} from './layout.utils';

interface FlexStyleProps extends CommonStyleProps, ContainerStyleProps {
    direction?: CSSProperties['flexDirection'];
    wrap?: CSSProperties['flexWrap'];
    grow?: number;
    shrink?: number;
}

export interface FlexContainerProps
    extends FlexStyleProps, Omit<ComponentPropsWithoutRef<'div'>, keyof FlexStyleProps | 'color'> {
    /** Overrides aplicados por debajo de 768px. */
    mobile?: FlexStyleProps;
    children?: ReactNode;
}

const flexDefaults: FlexStyleProps = { direction: 'row', gap: 'sm', wrap: 'nowrap' };

export const FlexContainer = forwardRef<HTMLDivElement, FlexContainerProps>(function FlexContainer(
    {
        direction, wrap, grow, shrink, gap, align, justify, padding, margin,
        spanGridColumn, right, center, mobile, className = '', style, children, ...props
    },
    ref,
) {
    const isMobile = useIsMobile();

    const resolved = mergeDefined<FlexStyleProps>(
        flexDefaults,
        { direction, wrap, grow, shrink, gap, align, justify, padding, margin, spanGridColumn, right, center },
        isMobile && mobile,
    );

    const layout = layoutParts(resolved);

    return (
        <div ref={ref} className={cx('flex', layout.className, className)}
             style={mergeStyles(layout.style, style)} {...props}>
            {children}
        </div>
    );
});

interface GridStyleProps extends CommonStyleProps, ContainerStyleProps {
    columns?: number | string;
    rows?: number | string;
    rowGap?: number | string;
    columnGap?: number | string;
}

export interface GridContainerProps
    extends GridStyleProps, Omit<ComponentPropsWithoutRef<'div'>, keyof GridStyleProps | 'color'> {
    /** Overrides aplicados por debajo de 768px. */
    mobile?: GridStyleProps;
    children?: ReactNode;
}

const gridDefaults: GridStyleProps = { gap: 'sm', columns: 1 };

export const GridContainer = forwardRef<HTMLDivElement, GridContainerProps>(function GridContainer(
    {
        columns, rows, rowGap, columnGap, gap, align, justify, padding, margin,
        spanGridColumn, right, center, mobile, className = '', style, children, ...props
    },
    ref,
) {
    const isMobile = useIsMobile();

    const resolved = mergeDefined<GridStyleProps>(
        gridDefaults,
        { columns, rows, rowGap, columnGap, gap, align, justify, padding, margin, spanGridColumn, right, center },
        isMobile && mobile,
    );

    const layout = layoutParts(resolved);

    return (
        <div ref={ref} className={cx('grid', layout.className, className)}
             style={mergeStyles(layout.style, style)} {...props}>
            {children}
        </div>
    );
});

export interface ContainerProps extends ComponentPropsWithoutRef<'div'> {
    children?: ReactNode;
}

/** Contenedor centrado de ancho máximo (lo usan las páginas de autenticación de react-forms). */
export const Container = forwardRef<HTMLDivElement, ContainerProps>(function Container(
    { children, className = '', ...props },
    ref,
) {
    return (
        <div ref={ref} className={cx('mx-auto my-3 max-w-[1128px] px-3', className)} {...props}>
            {children}
        </div>
    );
});

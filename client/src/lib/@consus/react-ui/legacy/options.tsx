import {
    forwardRef,
    useEffect,
    useState,
    type ComponentProps,
    type ComponentPropsWithoutRef,
    type CSSProperties,
    type ReactElement,
} from 'react';
import { SelectableCard, SmartImage, swiperScrollBar, Text, type ComparatorFn } from '@consus/react-ui';
import { GridContainer } from './containers';
import {
    commonStyle,
    containerStyle,
    cx,
    mergeStyles,
    type CommonStyleProps,
    type ContainerStyleProps,
} from './layout.utils';

export interface OptionImageCardProps extends Omit<ComponentProps<typeof SelectableCard>, 'active' | 'children'> {
    name: string;
    image?: string;
    minWidth?: number;
    active?: boolean;
    'data-testid'?: string;
}

export function OptionImageCard({
    name,
    image,
    active = false,
    minWidth = 100,
    'data-testid': dataTestId = 'option-image-card',
    ...props
}: OptionImageCardProps) {
    return (
        <SelectableCard data-testid={dataTestId} active={active} minWidth={minWidth} {...props}>
            <GridContainer columns={1} className="consus-option-image-card-styled-grid-container">
                {image && <SmartImage src={image} alt={name}/>}
                <Text size="xs" align="center" className={cx(!image && 'mt-2')}>
                    {name}
                </Text>
            </GridContainer>
        </SelectableCard>
    );
}

/** Argumentos que recibe el `render` de un slider por cada opción. */
export type OptionsSliderRender<T = unknown> = {
    option: T;
    active: boolean;
    onClick: () => void;
};

interface OptionsSliderContainerProps
    extends Omit<ComponentPropsWithoutRef<'div'>, 'color'>, CommonStyleProps, ContainerStyleProps {
    direction?: string;
    wrap?: string;
    grow?: number;
    /** Carrusel horizontal con barra discreta. */
    withScroll?: boolean;
}

const OptionsSliderContainer = forwardRef<HTMLDivElement, OptionsSliderContainerProps>(
    function OptionsSliderContainer(
        {
            withScroll, direction = 'row', wrap = 'nowrap', grow, gap, align, justify, padding, margin,
            spanGridColumn, right, center, className = '', style, children, ...props
        },
        ref,
    ) {
        return (
            <div ref={ref}
                 className={cx('flex', withScroll && swiperScrollBar(), className)}
                 style={mergeStyles(
                     {
                         flexDirection: direction as CSSProperties['flexDirection'],
                         flexWrap: wrap as CSSProperties['flexWrap'],
                         flexGrow: grow,
                     },
                     commonStyle({ padding, margin, right, center, spanGridColumn }),
                     containerStyle({ gap, align, justify }, { gap: 'sm' }),
                     style,
                 )}
                 {...props}>
                {children}
            </div>
        );
    },
);

export interface CheckOptionsSliderProps<T = unknown> {
    options: T[];
    selecteds?: T[];
    comparator?: ComparatorFn<T>;
    onChange: (options: T[]) => void;
    withScroll?: boolean;
    'data-testid'?: string;
    render: (props: OptionsSliderRender<T>) => ReactElement;
}

export function CheckOptionsSlider<T = unknown>({
    options,
    comparator,
    selecteds = [],
    onChange,
    withScroll = true,
    render,
    ...props
}: CheckOptionsSliderProps<T>) {
    const [innerSelecteds, setInnerSelecteds] = useState<T[]>(selecteds);

    const compare: ComparatorFn<T> = comparator ?? ((option: T) => (selected: T) => selected === option);

    useEffect(() => {
        setInnerSelecteds(selecteds);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [JSON.stringify(selecteds)]);

    const handleChange = (i: number) => {
        const updatedSelecteds: T[] = [...innerSelecteds];
        const option = options[i]!;
        if (innerSelecteds.includes(option)) {
            updatedSelecteds.splice(updatedSelecteds.findIndex((u) => u === option), 1);
        } else {
            updatedSelecteds.push(option);
        }

        setInnerSelecteds(updatedSelecteds);
        onChange(updatedSelecteds);
    };

    const isSelected = (option: T) => innerSelecteds.some(compare(option));

    return (
        <OptionsSliderContainer data-testid="shop-check-options" withScroll={withScroll} {...props}>
            {options.map((option, i) =>
                render({ option, active: isSelected(option), onClick: () => handleChange(i) }),
            )}
        </OptionsSliderContainer>
    );
}

export interface RadioOptionsSliderProps<T = unknown> {
    options: T[];
    selected?: T;
    comparator?: ComparatorFn<T>;
    onChange: (option: T | undefined) => void;
    withScroll?: boolean;
    'data-testid'?: string;
    render: (props: OptionsSliderRender<T>) => ReactElement;
}

/** Selección única; volver a elegir la opción activa la limpia. */
export function RadioOptionsSlider<T = unknown>({
    options,
    comparator,
    selected,
    onChange,
    withScroll = true,
    render,
    ...props
}: RadioOptionsSliderProps<T>) {
    const [innerSelected, setInnerSelected] = useState<T | undefined>(selected);

    const compare: ComparatorFn<T> = comparator ?? ((option: T) => (sel: T) => sel === option);

    useEffect(() => {
        setInnerSelected(selected);
    }, [selected]);

    const handleChange = (i: number) => {
        const option = options[i];
        if (option === innerSelected) {
            setInnerSelected(undefined);
            onChange(undefined);
            return;
        }
        setInnerSelected(option);
        onChange(option);
    };

    const isSelected = (option: T) => compare(option)(innerSelected as T);

    return (
        <OptionsSliderContainer data-testid="radio-options-selector" withScroll={withScroll} {...props}>
            {options.map((option, i) =>
                render({ option, active: isSelected(option), onClick: () => handleChange(i) }),
            )}
        </OptionsSliderContainer>
    );
}

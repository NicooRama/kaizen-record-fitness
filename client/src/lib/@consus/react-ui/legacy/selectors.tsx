import { forwardRef, useEffect, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { IconProp } from '@fortawesome/fontawesome-svg-core';
import { faTimesCircle } from '@fortawesome/free-regular-svg-icons';
import {
    Button,
    ButtonWrapper,
    Checkbox,
    swiperScrollBar,
    type ComparatorFn,
    type ConsusIntent,
    type ConsusRender,
} from '@consus/react-ui';
import { cx } from './layout.utils';

/**
 * Componentes que solo usa `@consus/react-forms` 5.0.0 (vía `./react-forms.shim.ts`):
 * stockear no los importa directo.
 */

function normalizeDisplay<T>(render: ConsusRender<T> | undefined): (item: T) => ReactNode {
    if (typeof render === 'function') return render;
    if (typeof render === 'string') return (item: T) => (item as Record<string, ReactNode>)[render];
    return (item: T) => item as ReactNode;
}

const INTENT_HOVER_FILL: Record<ConsusIntent, string> = {
    brand: 'hover:[&_path]:fill-brand-solid',
    neutral: 'hover:[&_path]:fill-neutral-solid',
    danger: 'hover:[&_path]:fill-danger-solid',
    success: 'hover:[&_path]:fill-success-solid',
    warning: 'hover:[&_path]:fill-warning-solid',
    info: 'hover:[&_path]:fill-info-solid',
};

const INTENT_ACTIVE_FILL: Record<ConsusIntent, string> = {
    brand: '[&_path]:fill-brand-solid',
    neutral: '[&_path]:fill-neutral-solid',
    danger: '[&_path]:fill-danger-solid',
    success: '[&_path]:fill-success-solid',
    warning: '[&_path]:fill-warning-solid',
    info: '[&_path]:fill-info-solid',
};

export interface InteractiveButtonProps extends Omit<ComponentPropsWithoutRef<'button'>, 'color'> {
    icon: IconProp;
    active?: boolean;
    intent?: ConsusIntent;
    /** Posiciona el botón en la esquina superior derecha. */
    onCorner?: boolean;
}

/** Botón circular sin chrome que se colorea al hover o al estar activo. */
export const InteractiveButton = ({
    icon,
    intent = 'brand',
    onCorner = false,
    active = false,
    className = '',
    style,
    ...props
}: InteractiveButtonProps) => (
    <ButtonWrapper
        aria-pressed={active}
        className={cx(
            'z-1 rounded-full bg-surface text-[22px]',
            'transition-[color] duration-[var(--consus-dur-fast)] touch-target',
            '[&_svg]:flex [&_path]:transition-[fill] [&_path]:duration-[var(--consus-dur-slow)]',
            '[&_path]:fill-fg-subtle',
            INTENT_HOVER_FILL[intent],
            active && cx('active', INTENT_ACTIVE_FILL[intent]),
            onCorner ? 'on-corner absolute -top-2.5 -right-2.5' : 'relative',
            className,
        )}
        style={style}
        {...props}
    >
        <FontAwesomeIcon icon={icon} aria-hidden="true"/>
    </ButtonWrapper>
);

export type InteractiveRemoveButtonProps = Omit<InteractiveButtonProps, 'icon'>;

export const InteractiveRemoveButton = ({ className = '', ...props }: InteractiveRemoveButtonProps) => (
    <InteractiveButton intent="danger" icon={faTimesCircle} className={className} {...props}/>
);

export interface CheckOptionsSelectorProps<T> extends Omit<ComponentPropsWithoutRef<'div'>, 'onChange'> {
    options: T[];
    selecteds?: T[];
    render?: ConsusRender<T>;
    comparator?: ComparatorFn<T>;
    onChange: (selecteds: T[]) => void;
    children?: ReactNode;
    withScroll?: boolean;
}

export function CheckOptionsSelector<T>({
    options,
    selecteds = [],
    comparator,
    render,
    onChange,
    children,
    withScroll = true,
    ...props
}: CheckOptionsSelectorProps<T>) {
    const [innerSelecteds, setInnerSelecteds] = useState<T[]>(selecteds);

    const compare: ComparatorFn<T> = comparator ?? ((option: T) => (selected: T) => selected === option);

    useEffect(() => {
        setInnerSelecteds(selecteds);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [JSON.stringify(selecteds)]);

    const handleChange = (i: number) => {
        const updatedSelecteds: T[] = [...innerSelecteds];
        const option = options[i];
        if (option === undefined) return;
        if (innerSelecteds.includes(option)) {
            updatedSelecteds.splice(updatedSelecteds.findIndex((u) => u === option), 1);
        } else {
            updatedSelecteds.push(option);
        }

        setInnerSelecteds(updatedSelecteds);
        onChange(updatedSelecteds);
    };

    const isSelected = (option: T) => innerSelecteds.some(compare(option));
    const display = normalizeDisplay(render);

    return (
        <div className={cx(
            'consus-check-options-selector',
            withScroll && 'max-mobile:flex-nowrap',
            withScroll && swiperScrollBar(),
        )} {...props}>
            {options.map((option, i) => (
                <Checkbox key={i}
                          className="checkbox"
                          checked={isSelected(option)}
                          handleLabelClick
                          onChange={() => handleChange(i)}
                          data-testid="checkbox">
                    {display(option)}
                </Checkbox>
            ))}
            {!!children && children}
        </div>
    );
}

export interface OptionSelectorProps<T = unknown> extends Omit<ComponentPropsWithoutRef<'div'>, 'onChange'> {
    options?: T[];
    selected?: T;
    onChange?: (option: T | null) => void;
    comparator?: (option: T) => boolean;
    render?: ConsusRender<T>;
}

export function OptionSelector<T = unknown>({
    options = [],
    selected,
    onChange = () => {},
    comparator,
    render,
    className = '',
    ...props
}: OptionSelectorProps<T>) {
    const [innerSelected, setInnerSelected] = useState<T | null | undefined>(selected);

    const compare = comparator ?? ((option: T) => innerSelected === option);

    useEffect(() => {
        setInnerSelected(selected);
    }, [selected]);

    const display = normalizeDisplay(render);

    const handleChange = (optionSelected: T) => {
        const newOptionSelected = optionSelected === innerSelected ? null : optionSelected;
        setInnerSelected(newOptionSelected);
        onChange(newOptionSelected);
    };

    return (
        <div className={cx('consus-option-selector-container', className)} {...props}>
            {options.map((option, index) => (
                <Button onClick={() => handleChange(option)} active={compare(option)} variant="secondary" key={index}>
                    {display(option)}
                </Button>
            ))}
        </div>
    );
}

export type RadioButtonVariant = 'plain' | 'bordered';

export interface RadioButtonProps extends Omit<ComponentPropsWithoutRef<'button'>, 'children'> {
    children?: ReactNode;
    checked?: boolean;
    onCheck: () => void;
    variant?: RadioButtonVariant;
    className?: string;
    disabled?: boolean;
}

export const RadioButton = forwardRef<HTMLButtonElement, RadioButtonProps>(function RadioButton(
    { children, checked, onCheck, variant = 'plain', className = '', disabled, ...props },
    ref,
) {
    return (
        <ButtonWrapper
            ref={ref}
            className={cx(
                'consus-radio-button-styled-button-wrapper',
                'radio',
                variant === 'bordered' && 'bordered',
                checked && 'checked',
                disabled && 'disabled',
                className,
            )}
            onClick={!disabled ? onCheck : () => {}}
            {...props}
        >
            <div className="box">
                <div className="icon"></div>
            </div>
            {children}
        </ButtonWrapper>
    );
});

export interface RadioButtonGroupProps<T> extends Omit<ComponentPropsWithoutRef<'div'>, 'onChange'> {
    options: T[];
    render?: ConsusRender<T>;
    selected?: T;
    className?: string;
    comparator?: (option: T) => boolean;
    onCheck: (option: T) => void;
    disabled?: boolean;
    /** Chrome de cada opción. Default `bordered`, como en la librería. */
    variant?: RadioButtonVariant;
}

export function RadioButtonGroup<T>({
    options,
    render,
    onCheck,
    selected,
    comparator,
    className = '',
    disabled,
    variant = 'bordered',
    ...props
}: RadioButtonGroupProps<T>) {
    const display = normalizeDisplay(render);
    const isChecked = comparator ?? ((option: T) => option === selected);

    return (
        <div className={cx('consus-radio-button-group-container', className)} {...props}>
            {options.map((option, index) => (
                <RadioButton onCheck={() => onCheck(option)}
                             checked={isChecked(option)}
                             variant={variant}
                             className="radio-container"
                             key={index}
                             disabled={disabled}>
                    {display(option)}
                </RadioButton>
            ))}
        </div>
    );
}

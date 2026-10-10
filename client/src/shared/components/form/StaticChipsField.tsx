import {useId} from "react";
import {ChipGroup, ToggleChip} from "@consus/react-ui";
import {Static} from "../../../statics/static.interface";
import {includesStatic, sameStatic} from "../../../statics/static.utils";
import {FieldLabel} from "./FieldLabel";

interface BaseProps {
    label: string;
    options: Static[];
    optional?: boolean;
}

interface SingleProps extends BaseProps {
    multiple?: false;
    value: Static | null | undefined;
    onChange: (value: Static | null) => void;
}

interface MultipleProps extends BaseProps {
    multiple: true;
    value: Static[];
    onChange: (value: Static[]) => void;
}

const pluralChosen = (count: number) => count === 0 ? 'Podés elegir varias' : count === 1 ? '1 elegido' : `${count} elegidos`;

/**
 * Elegir estáticos con chips: uno solo (tocar el elegido lo desmarca) o varios.
 * Reemplaza a los radios y checkboxes del formulario anterior.
 */
export const StaticChipsField = (props: SingleProps | MultipleProps) => {
    const labelId = useId();
    const {label, options, optional} = props;

    const isSelected = (option: Static) => props.multiple ? includesStatic(props.value, option) : sameStatic(props.value, option);

    const toggle = (option: Static) => {
        if (props.multiple) {
            props.onChange(isSelected(option) ? props.value.filter(value => !sameStatic(value, option)) : [...props.value, option]);
        } else {
            props.onChange(isSelected(option) ? null : option);
        }
    };

    return (
        <div className={'flex flex-col gap-sm'}>
            <FieldLabel id={labelId} optional={optional} hint={props.multiple ? pluralChosen(props.value.length) : undefined}>{label}</FieldLabel>
            <ChipGroup label={label} aria-labelledby={labelId}>
                {options.map(option => (
                    <ToggleChip key={option._id || option.name}
                                type={'button'}
                                label={option.name}
                                selected={isSelected(option)}
                                trailing={props.multiple && isSelected(option) ? '✓' : undefined}
                                onClick={() => toggle(option)}/>
                ))}
            </ChipGroup>
        </div>
    );
};

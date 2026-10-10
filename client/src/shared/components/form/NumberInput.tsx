import {useState} from "react";
import {Input} from "@consus/react-ui";

interface Props {
    value?: number | null;
    onChange: (value: number | null) => void;
    label?: string;
    placeholder?: string;
    'aria-label'?: string;
    size?: 'sm' | 'md' | 'lg';
    allowDecimals?: boolean;
}

const format = (value?: number | null) => value === null || value === undefined ? '' : String(value).replace('.', ',');

const parse = (text: string): number | null => {
    const normalized = text.replace(',', '.');
    if (normalized === '' || normalized === '.') return null;
    const number = Number(normalized);
    return Number.isNaN(number) ? null : number;
};

/**
 * Un número opcional: vacío es `null`, no 0. Acepta coma decimal ("57,5"), que
 * es como se escribe en Argentina.
 *
 * Guarda el texto tal cual se tipea: si se derivara del número, "57," se
 * volvería "57" en cada tecla y no se podría escribir un decimal.
 */
export const NumberInput = ({value, onChange, allowDecimals = true, ...props}: Props) => {
    const [text, setText] = useState(format(value));
    const [previousValue, setPreviousValue] = useState(value);

    // Si el valor cambia desde afuera (deshacer, copiar una serie), se adopta.
    if (value !== previousValue) {
        setPreviousValue(value);
        if (parse(text) !== (value ?? null)) setText(format(value));
    }

    return (
        <Input {...props}
               inputMode={allowDecimals ? 'decimal' : 'numeric'}
               value={text}
               onTextChange={raw => {
                   const cleaned = allowDecimals ? raw.replace(/[^\d,.]/g, '').replace(/([,.].*)[,.]/, '$1') : raw.replace(/\D/g, '');
                   setText(cleaned);
                   const parsed = parse(cleaned);
                   setPreviousValue(parsed);
                   onChange(parsed);
               }}/>
    );
};

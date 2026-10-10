import clsx from "clsx";
import {NextSet} from "../training.interface";
import {nextSetOption, nextSetOptions} from "../nextSet.options";

const solidClassName = {success: 'bg-success text-fg-on-solid', warning: 'bg-warning text-fg-on-solid', danger: 'bg-danger text-fg-on-solid'};
const softClassName = {success: 'bg-success-soft text-success-fg', warning: 'bg-warning-soft text-warning-fg', danger: 'bg-danger-soft text-danger-fg'};

/** El ícono redondo del detalle (↑ = ↓), con el texto en el tooltip y para el lector de pantalla. */
export const NextSetIcon = ({value}: { value?: NextSet | null }) => {
    const option = nextSetOption(value);
    if (!option) return null;
    return (
        <span title={option.tip} aria-label={option.tip}
              className={clsx('inline-flex size-[20px] flex-none items-center justify-center rounded-full text-xs font-bold', solidClassName[option.intent])}>
            {option.icon}
        </span>
    );
};

/** La pastilla con texto ("↑ Subir") del resumen de un ejercicio cerrado. */
export const NextSetPill = ({value}: { value?: NextSet | null }) => {
    const option = nextSetOption(value);
    if (!option) return null;
    return (
        <span className={clsx('rounded-sm px-sm py-[2px] text-xs font-semibold', softClassName[option.intent])}>
            {option.icon} {option.label}
        </span>
    );
};

interface SelectorProps {
    value?: NextSet | null;
    onChange: (value: NextSet | null) => void;
    exerciseName: string;
}

/** Los tres botones de "La próxima vez, el peso…". Tocar el elegido lo desmarca. */
export const NextSetSelector = ({value, onChange, exerciseName}: SelectorProps) => (
    <div role={'radiogroup'} aria-label={`Próxima vez, el peso de ${exerciseName}`} className={'grid grid-cols-3 gap-sm'}>
        {nextSetOptions.map(option => {
            const selected = option.value === value;
            return (
                <button key={option.value} type={'button'} role={'radio'} aria-checked={selected}
                        onClick={() => onChange(selected ? null : option.value)}
                        className={clsx('h-[34px] cursor-pointer whitespace-nowrap rounded-full border-[1.5px] border-solid text-xs font-semibold',
                            option.intent === 'success' && 'border-success-line',
                            option.intent === 'warning' && 'border-warning-line',
                            option.intent === 'danger' && 'border-danger-line',
                            selected ? solidClassName[option.intent] : softClassName[option.intent])}>
                    {option.icon} {option.label}
                </button>
            );
        })}
    </div>
);

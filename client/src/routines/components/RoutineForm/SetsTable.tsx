import {Button, Input, Text} from "@consus/react-ui";
import {ExerciseSet, ExerciseUnit} from "../../routine.interface";
import {isValidQuantity, unitLongLabel} from "../../routine.utils";
import {NumberInput} from "../../../shared/components/form/NumberInput";

interface Props {
    sets: ExerciseSet[];
    unit: ExerciseUnit;
    exerciseName: string;
    showErrors?: boolean;
    onChange: (setIndex: number, changes: Partial<ExerciseSet>) => void;
    onAdd: () => void;
    onRemove: (setIndex: number) => void;
}

const headerClassName = 'text-xxs font-semibold uppercase tracking-[.05em] text-fg-muted';

/**
 * Las series de un ejercicio como tabla: una fila por serie con la cantidad y
 * los kg. La cantidad acepta "10", un rango "8-12" o "F" para "al fallo".
 */
export const SetsTable = ({sets, unit, exerciseName, showErrors, onChange, onAdd, onRemove}: Props) => (
    <div className={'flex max-w-[440px] flex-[1_1_300px] flex-col gap-[6px]'}>
        <div className={'grid grid-cols-[40px_minmax(0,1fr)_minmax(0,1fr)_32px] gap-sm'}>
            <span className={headerClassName}>Serie</span>
            <span className={headerClassName}>{unitLongLabel(unit)}</span>
            <span className={headerClassName}>Peso (kg)</span>
            <span/>
        </div>
        {sets.map((set, index) => {
            const invalid = showErrors && !isValidQuantity(set.quantity);
            return (
                <div key={set._id || index} className={'grid grid-cols-[40px_minmax(0,1fr)_minmax(0,1fr)_32px] items-center gap-sm'}>
                    <Text tag={'span'} size={'sm'} weight={'semiBold'} color={'muted'} className={'pl-xxs tabular-nums'}>{index + 1}</Text>
                    <Input size={'sm'}
                           value={set.quantity}
                           placeholder={unit === 'reps' ? 'ej. 10' : 'ej. 30'}
                           aria-label={`${unitLongLabel(unit)} de la serie ${index + 1} de ${exerciseName}`}
                           aria-invalid={invalid || undefined}
                           errorText={invalid ? 'Completá' : undefined}
                           onTextChange={quantity => onChange(index, {quantity})}/>
                    <NumberInput size={'sm'}
                                 value={set.weight}
                                 placeholder={'—'}
                                 aria-label={`Kg de la serie ${index + 1} de ${exerciseName}`}
                                 onChange={weight => onChange(index, {weight})}/>
                    <Button type={'button'} variant={'ghost'} intent={'neutral'} size={'sm'} iconOnly
                            aria-label={`Quitar la serie ${index + 1}`} onClick={() => onRemove(index)}>×</Button>
                </div>
            );
        })}
        <div>
            <Button type={'button'} variant={'link'} size={'sm'} onClick={onAdd}>+ Agregar serie</Button>
        </div>
    </div>
);

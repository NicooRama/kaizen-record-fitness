import clsx from "clsx";
import {Button, Input, Text} from "@consus/react-ui";
import {PerformedSet} from "../../training.interface";
import {isSetDone, suggestionsFor, valueOf, weightOf} from "../../training.utils";
import {NumberInput} from "../../../shared/components/form/NumberInput";
import {formatNumber} from "../../../shared/utils/number.utils";
import {ExerciseUnit} from "../../../routines/routine.interface";
import {useIsMobile} from "../../../shared/hooks/useIsMobile";

interface Props {
    set: PerformedSet;
    index: number;
    unit: ExerciseUnit;
    /** La misma serie la vez pasada: el gris de los campos, el ↻ y las sugerencias. */
    previous?: PerformedSet;
    exerciseName: string;
    /** "Serie" o "Ronda". */
    setLabel: string;
    onChange: (changes: Partial<PerformedSet>) => void;
}

const unitSuffix: Record<ExerciseUnit, string> = {reps: 'reps', seconds: 's', minutes: 'min'};

/**
 * Una serie del registro: cantidad y kg con lo de la vez pasada en gris. ↻
 * copia ese valor a un campo; las sugerencias (igual, −1, −2) completan la
 * serie entera de un toque.
 */
export const PerformedSetRow = ({set, index, unit, previous, exerciseName, setLabel, onChange}: Props) => {
    const isMobile = useIsMobile();
    const done = isSetDone(set);
    const previousValue = valueOf(previous);
    const previousWeight = weightOf(previous);
    const suggestions = suggestionsFor(previous);
    // El valor crudo: 0 kg (ejercicio sin carga) se tiene que ver en el campo.
    const currentWeight = set.weight === undefined || set.weight === null || (set.weight as unknown) === '' ? null : Number(set.weight);

    return (
        <div className={clsx('flex flex-wrap items-center gap-x-md gap-y-sm rounded-lg p-sm', done ? 'bg-success-soft' : 'bg-canvas')}>
            <div className={'flex flex-auto items-center gap-sm'}>
                <span aria-label={`${setLabel} ${index + 1}${done ? ', completa' : ''}`}
                      className={clsx('flex size-[28px] flex-none items-center justify-center rounded-full text-xs font-bold tabular-nums',
                          done ? 'bg-success text-fg-on-solid' : 'bg-surface-sunken text-fg-muted')}>
                    {done ? '✓' : index + 1}
                </span>
                <div className={'flex items-center gap-xxs'}>
                    <div className={isMobile ? 'w-[56px]' : 'w-[72px]'}>
                        <Input size={'sm'} inputMode={'numeric'} value={String(set.value ?? '')}
                               placeholder={previousValue !== null ? formatNumber(previousValue) : set.quantity || ''}
                               aria-label={`${unitSuffix[unit]} de la ${setLabel.toLowerCase()} ${index + 1} de ${exerciseName}`}
                               onTextChange={value => onChange({value: value.replace(/[^\d]/g, '')})}/>
                    </div>
                    {previousValue !== null && (
                        <Button variant={'ghost'} intent={'neutral'} size={'sm'} iconOnly
                                aria-label={`Repetir ${previousValue} ${unitSuffix[unit]}`}
                                onClick={() => onChange({value: String(previousValue)})}>↻</Button>
                    )}
                </div>
                <Text tag={'span'} size={'xs'} color={'subtle'}>{unitSuffix[unit]} ×</Text>
                <div className={'flex items-center gap-xxs'}>
                    <div className={isMobile ? 'w-[64px]' : 'w-[72px]'}>
                        {/* NumberInput adopta solo los cambios que vienen de afuera (una sugerencia, el ↻). */}
                        <NumberInput size={'sm'} value={currentWeight}
                                     placeholder={previousWeight !== null ? formatNumber(previousWeight) : '—'}
                                     aria-label={`Kg de la ${setLabel.toLowerCase()} ${index + 1} de ${exerciseName}`}
                                     onChange={weight => onChange({weight})}/>
                    </div>
                    {previousWeight !== null && (
                        <Button variant={'ghost'} intent={'neutral'} size={'sm'} iconOnly
                                aria-label={`Repetir ${formatNumber(previousWeight)} kg`}
                                onClick={() => onChange({weight: previousWeight})}>↻</Button>
                    )}
                </div>
                <Text tag={'span'} size={'xs'} color={'subtle'}>kg</Text>
            </div>
            {suggestions.length > 0 && (
                <div className={clsx('flex items-center gap-xxs', isMobile && 'pl-[36px]')}>
                    {suggestions.map(suggestion => {
                        const selected = String(set.value) === suggestion.value && currentWeight === suggestion.weight;
                        const label = suggestion.weight ? `${suggestion.value}×${formatNumber(suggestion.weight)}` : `${suggestion.value} ${unitSuffix[unit]}`;
                        return (
                            <Button key={suggestion.value} variant={selected ? 'solid' : 'outline'} intent={'neutral'} size={'sm'}
                                    aria-label={`Completar con ${label}`}
                                    onClick={() => onChange({value: suggestion.value, weight: suggestion.weight})}>
                                {label}
                            </Button>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

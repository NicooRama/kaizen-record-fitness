import {Control, Controller, FieldErrors} from "react-hook-form";
import {ChipGroup, Input, RadioCard, RadioGroup, RichInput, ToggleChip} from "@consus/react-ui";
import {Routine, RoutineType} from "../../routine.interface";
import {GOAL_OTHER as OTHER, goalOptions} from "../../routine.utils";
import {FieldLabel} from "../../../shared/components/form/FieldLabel";

interface Props {
    control: Control<Routine>;
    errors: FieldErrors<Routine>;
}

/**
 * El objetivo es un solo valor. Los de la lista se eligen con un chip; "Otro"
 * abre un texto libre, y una rutina vieja con un objetivo fuera de la lista
 * arranca con "Otro" elegido y su texto.
 */
const GoalField = ({value, onChange}: { value: string, onChange: (value: string) => void }) => {
    const isOther = value === OTHER || (!!value && !goalOptions.includes(value));
    const otherText = value === OTHER ? '' : value;

    return (
        <div className={'flex flex-col gap-sm'}>
            <FieldLabel optional>Objetivo</FieldLabel>
            <ChipGroup label={'Objetivo'}>
                {goalOptions.map(goal => (
                    <ToggleChip key={goal} type={'button'} label={goal} selected={value === goal}
                                onClick={() => onChange(value === goal ? '' : goal)}/>
                ))}
                <ToggleChip type={'button'} label={'+ Otro'} selected={isOther} onClick={() => onChange(isOther ? '' : OTHER)}/>
            </ChipGroup>
            {isOther && (
                <Input size={'sm'} aria-label={'Otro objetivo'} placeholder={'¿Cuál?'} value={otherText === OTHER ? '' : otherText}
                       onTextChange={text => onChange(text || OTHER)}/>
            )}
        </div>
    );
};

/** Paso 1 (diseño 2a): nombre, objetivo, tipo y descripción en una tarjeta. */
export const RoutineBasicDataStep = ({control, errors}: Props) => (
    <div className={'flex flex-col gap-lg rounded-xl border border-line-muted bg-surface p-lg shadow-sm sm:p-xlg'}>
        <Controller name={'name'} control={control}
                    rules={{validate: value => !!value?.trim() || 'Ingresá un nombre'}}
                    render={({field}) => (
                        <Input label={'Nombre'} required value={field.value} onTextChange={field.onChange} onBlur={field.onBlur}
                               errorText={errors.name?.message}/>
                    )}/>
        <Controller name={'goal'} control={control} render={({field}) => <GoalField value={field.value} onChange={field.onChange}/>}/>
        <Controller name={'type'} control={control} render={({field}) => (
            <RadioGroup label={'Tipo'} value={field.value} onChange={value => field.onChange(value as RoutineType)} minItemWidth={240}>
                <RadioCard value={'daily'} title={'Diaria'} description={'Cada día de la rutina va en un día fijo de la semana.'}/>
                <RadioCard value={'cyclical'} title={'Cíclica'} description={'Los días se hacen en orden; al terminar el último se vuelve al primero.'}/>
            </RadioGroup>
        )}/>
        <Controller name={'description'} control={control} render={({field}) => (
            <div className={'flex flex-col gap-sm'}>
                <FieldLabel optional>Descripción</FieldLabel>
                <RichInput initialValue={field.value} onChange={field.onChange}
                           placeholder={'Para quién es, cuántas semanas, cómo progresar las cargas…'}/>
            </div>
        )}/>
    </div>
);

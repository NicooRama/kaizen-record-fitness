import {Button, Input, TrashButton} from "@consus/react-ui";
import {FieldLabel} from "./FieldLabel";

interface Props {
    label: string;
    value: string[];
    onChange: (value: string[]) => void;
    itemPlaceholder: (index: number) => string;
    addLabel: string;
}

/**
 * Una lista de renglones de texto (pasos, errores, observaciones): cada uno
 * numerado, con su papelera, y un "+ Agregar" al final. Los renglones vacíos se
 * descartan al guardar.
 */
export const StringListField = ({label, value, onChange, itemPlaceholder, addLabel}: Props) => {
    const update = (index: number, text: string) => onChange(value.map((item, i) => i === index ? text : item));
    const remove = (index: number) => onChange(value.filter((_, i) => i !== index));

    return (
        <div className={'flex flex-col gap-sm'}>
            <FieldLabel>{label}</FieldLabel>
            {value.map((item, index) => (
                <div key={index} className={'flex items-center gap-sm'}>
                    <span aria-hidden={true} className={'w-[22px] flex-none text-center text-xs font-bold text-fg-subtle tabular-nums'}>
                        {index + 1}
                    </span>
                    <div className={'min-w-0 flex-1'}>
                        <Input value={item}
                               aria-label={`${label} ${index + 1}`}
                               placeholder={itemPlaceholder(index)}
                               onTextChange={text => update(index, text)}/>
                    </div>
                    <TrashButton type={'button'} variant={'ghost'} mini aria-label={`Quitar ${itemPlaceholder(index).toLowerCase()}`}
                                 onClick={() => remove(index)}/>
                </div>
            ))}
            <div className={'pl-[30px]'}>
                <Button type={'button'} variant={'link'} size={'sm'} onClick={() => onChange([...value, ''])}>+ {addLabel}</Button>
            </div>
        </div>
    );
};

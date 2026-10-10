import {FormEvent, useState} from "react";
import {Button, Card, Heading, Input, Text} from "@consus/react-ui";
import {Static, StaticType} from "../static.interface";
import {isDuplicate, newStatic} from "../staticAdmin.utils";
import {useCreateStatic, useUpdateStaticType} from "../staticAdmin.hooks";
import {NotifierService} from "../../shared/notifier.service";
import {useIsMobile} from "../../shared/hooks/useIsMobile";
import {StaticMessages} from "../static.messages";

interface Props {
    type: StaticType;
    values: Static[];
    /** El valor que se acaba de eliminar y todavía se puede recuperar. */
    pendingRemoval?: Static;
    pendingRemovalUses: number;
    onRemove: (staticc: Static) => void;
    onUndo: () => void;
}

const plural = (count: number) => count === 1 ? '1 valor' : `${count} valores`;

/**
 * Los valores de un tipo (diseño 1a): el campo para agregar arriba (Enter
 * agrega, avisa duplicados), los valores ordenados en columnas y eliminar con
 * un ✕ discreto y "Deshacer" en lugar de un botón rojo por fila.
 */
export const StaticValuesCard = ({type, values, pendingRemoval, pendingRemovalUses, onRemove, onUndo}: Props) => {
    const isMobile = useIsMobile();
    const [draft, setDraft] = useState('');
    const [tried, setTried] = useState(false);
    const [justAdded, setJustAdded] = useState<string>();
    const [renaming, setRenaming] = useState(false);
    const [newName, setNewName] = useState(type.name);
    const createStatic = useCreateStatic();
    const updateType = useUpdateStaticType();

    const name = draft.trim();
    const duplicate = !!name && isDuplicate(values, name);
    const error = duplicate ? `"${name}" ya existe en ${type.name}.` : tried && !name ? 'Ingresá un nombre.' : undefined;

    const add = async (event?: FormEvent) => {
        event?.preventDefault();
        if (!name || duplicate) {
            setTried(true);
            return;
        }
        await createStatic.mutateAsync(newStatic(name, type));
        setJustAdded(name);
        setDraft('');
        setTried(false);
    };

    const rename = async (event: FormEvent) => {
        event.preventDefault();
        const trimmed = newName.trim();
        if (!trimmed || trimmed === type.name) {
            setRenaming(false);
            return;
        }
        await updateType.mutateAsync({_id: type._id, name: trimmed, accessor: type.accessor});
        NotifierService.showSuccess(StaticMessages.TYPE_RENAMED);
        setRenaming(false);
    };

    return (
        <Card padding={'lg'} className={'min-w-0 flex-1'}>
            <div className={'flex flex-col gap-lg'}>
                {renaming ? (
                    <form onSubmit={rename} className={'flex flex-wrap items-end gap-sm'}>
                        <div className={'min-w-[200px] flex-1'}>
                            <Input label={'Nombre del tipo'} value={newName} onTextChange={setNewName} autoFocus/>
                        </div>
                        <Button type={'button'} variant={'ghost'} intent={'neutral'} onClick={() => setRenaming(false)}>Cancelar</Button>
                        <Button type={'submit'} intent={'brand'} loading={updateType.isPending}>Guardar</Button>
                    </form>
                ) : (
                    <div className={'flex items-start justify-between gap-md'}>
                        <div className={'flex min-w-0 flex-col gap-xxs'}>
                            <Heading level={2} size={'lg'}>{type.name}</Heading>
                            <Text size={'xs'} color={'muted'}>
                                <span className={'font-mono'}>{type.accessor}</span> · {plural(values.length)}
                            </Text>
                        </div>
                        <Button variant={'ghost'} intent={'neutral'} size={'sm'} onClick={() => {
                            setNewName(type.name);
                            setRenaming(true);
                        }}>Renombrar</Button>
                    </div>
                )}

                <form onSubmit={add} className={'flex flex-col gap-xxs'}>
                    <div className={'flex gap-sm'}>
                        <div className={'min-w-0 flex-1'}>
                            <Input value={draft}
                                   aria-label={`Nuevo valor de ${type.name.toLowerCase()}`}
                                   placeholder={`Nuevo valor de ${type.name.toLowerCase()}`}
                                   aria-invalid={!!error || undefined}
                                   onTextChange={text => {
                                       setDraft(text);
                                       setTried(false);
                                   }}/>
                        </div>
                        <Button type={'submit'} intent={'brand'} loading={createStatic.isPending} disabled={!name || duplicate}>Agregar</Button>
                    </div>
                    <Text size={'xxs'} intent={error ? 'danger' : undefined} color={error ? undefined : 'subtle'} role={error ? 'alert' : undefined}>
                        {error || 'Enter para agregar. Se ordenan alfabéticamente.'}
                    </Text>
                </form>

                {pendingRemoval && (
                    <div role={'status'} className={'flex items-center justify-between gap-md rounded-md bg-inverse px-md py-sm text-xs text-fg-on-solid'}>
                        <span>
                            Se eliminó "{pendingRemoval.name}"
                            {pendingRemovalUses > 0 && ` · lo ${pendingRemovalUses === 1 ? 'usa 1 ejercicio' : `usan ${pendingRemovalUses} ejercicios`}, que lo conservan`}
                        </span>
                        <button type={'button'} onClick={onUndo} className={'cursor-pointer border-0 bg-transparent p-0 font-bold text-fg-on-solid underline'}>
                            Deshacer
                        </button>
                    </div>
                )}

                {values.length === 0 ? (
                    <Text size={'sm'} color={'muted'}>Todavía no hay valores. Agregá el primero arriba.</Text>
                ) : (
                    <ul className={'m-0 grid list-none gap-x-lg border-t border-line-muted p-0'}
                        // Por estilo: la variante sm: de Tailwind perdía contra el grid-cols-1 de la librería.
                        style={{gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(220px, 1fr))'}}>
                        {values.map(value => (
                            <li key={value._id || value.name}
                                className={`flex min-h-[44px] items-center justify-between gap-sm border-b border-line-muted pl-xxs ${value.name === justAdded ? 'bg-success-soft' : ''}`}>
                                <Text tag={'span'} size={'sm'}>{value.name}</Text>
                                <button type={'button'} aria-label={`Eliminar ${value.name}`} title={'Eliminar'} onClick={() => onRemove(value)}
                                        className={'flex size-[32px] flex-none cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-sm text-fg-subtle hover:bg-danger-soft hover:text-danger-fg'}>
                                    ✕
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </Card>
    );
};

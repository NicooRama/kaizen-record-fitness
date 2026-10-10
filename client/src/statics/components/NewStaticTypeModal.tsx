import {FormEvent, useState} from "react";
import {Button, Input, Modal} from "@consus/react-ui";
import {StaticType} from "../static.interface";
import {toAccessor} from "../staticAdmin.utils";
import {useCreateStaticType} from "../staticAdmin.hooks";
import {NotifierService} from "../../shared/notifier.service";
import {StaticMessages} from "../static.messages";

interface Props {
    open: boolean;
    onClose: () => void;
    onCreated: (type: StaticType) => void;
}

/**
 * Un tipo nuevo: el nombre y la clave (`accessor`) que usa el código para
 * encontrar sus valores. La clave se propone a partir del nombre mientras no se
 * la edite a mano.
 */
export const NewStaticTypeModal = ({open, onClose, onCreated}: Props) => {
    const [name, setName] = useState('');
    const [accessor, setAccessor] = useState('');
    const [accessorTouched, setAccessorTouched] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const createType = useCreateStaticType();

    const close = () => {
        setName('');
        setAccessor('');
        setAccessorTouched(false);
        setSubmitted(false);
        onClose();
    };

    const submit = async (event: FormEvent) => {
        event.preventDefault();
        setSubmitted(true);
        if (!name.trim() || !accessor.trim()) return;
        const response = await createType.mutateAsync({name: name.trim(), accessor: accessor.trim()});
        NotifierService.showSuccess(StaticMessages.TYPE_CREATED);
        onCreated(response.data.data);
        close();
    };

    return (
        <Modal open={open} onClose={close} size={'sm'} title={'Nuevo tipo'}
               description={'Un grupo de valores configurables, como "Equipamiento" o "Músculos".'}
               footer={<>
                   <Button type={'button'} variant={'ghost'} intent={'neutral'} onClick={close}>Cancelar</Button>
                   <Button type={'submit'} form={'new-static-type'} intent={'brand'} loading={createType.isPending}>Crear tipo</Button>
               </>}>
            <form id={'new-static-type'} onSubmit={submit} className={'flex flex-col gap-lg'}>
                <Input label={'Nombre'} required value={name} autoFocus
                       errorText={submitted && !name.trim() ? 'Ingresá un nombre' : undefined}
                       onTextChange={text => {
                           setName(text);
                           if (!accessorTouched) setAccessor(toAccessor(text));
                       }}/>
                <Input label={'Clave'} required value={accessor}
                       helperText={'La usa el código para encontrar los valores. No se puede cambiar después.'}
                       errorText={submitted && !accessor.trim() ? 'Ingresá una clave' : undefined}
                       onTextChange={text => {
                           setAccessor(text.replace(/\s/g, ''));
                           setAccessorTouched(true);
                       }}/>
            </form>
        </Modal>
    );
};

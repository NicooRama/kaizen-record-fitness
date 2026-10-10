import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {Badge, Button, EditButton, Heading, Modal, PageHeaderBar, TrashButton} from "@consus/react-ui";
import {Exercise} from "../../exercise.interface";
import {BackLink} from "../../../shared/components/BackLink";
import {isOwnExercise} from "../../exercise.utils";

interface Props {
    exercise: Exercise;
    onRemove: () => Promise<unknown>;
    removing: boolean;
    children?: React.ReactNode;
}

/**
 * Encabezado del detalle: volver, nombre, grupo/acción/modalidad como
 * etiquetas y las acciones. Los ejercicios del sistema no se pueden borrar
 * (el server lo rechaza); editarlos crea una copia propia.
 */
export const ExerciseDetailsHeader = ({exercise, onRemove, removing, children}: Props) => {
    const navigate = useNavigate();
    const [confirming, setConfirming] = useState(false);

    return (
        <PageHeaderBar sticky={'never'}>
            <div className={'mx-auto flex w-full max-w-[1280px] flex-col gap-md'}>
                <BackLink to={'/ejercicios'}>Ejercicios</BackLink>
                <div className={'flex flex-wrap items-start justify-between gap-lg'}>
                    <div className={'flex min-w-0 flex-col gap-sm'}>
                        <Heading level={1} size={'lg'}>{exercise.name}</Heading>
                        <div className={'flex flex-wrap gap-xxs'}>
                            {exercise.group && <Badge intent={'brand'} variant={'soft'} size={'sm'} shape={'rounded'}>{exercise.group.name}</Badge>}
                            {exercise.action && <Badge intent={'neutral'} variant={'soft'} size={'sm'} shape={'rounded'}>{exercise.action.name}</Badge>}
                            {exercise.modalities.map(modality => (
                                <Badge key={modality._id || modality.name} intent={'neutral'} variant={'soft'} size={'sm'} shape={'rounded'}>{modality.name}</Badge>
                            ))}
                            {!isOwnExercise(exercise) && <Badge intent={'info'} variant={'outline'} size={'sm'} shape={'rounded'}>Del sistema</Badge>}
                        </div>
                    </div>
                    <div className={'flex items-center gap-sm'}>
                        <EditButton aria-label={'Editar ejercicio'} onClick={() => navigate(`/ejercicios/${exercise._id}/editar`)}/>
                        {isOwnExercise(exercise) && (
                            <TrashButton aria-label={'Eliminar ejercicio'} onClick={() => setConfirming(true)}/>
                        )}
                    </div>
                </div>
                {children}
            </div>

            <Modal open={confirming}
                   onClose={() => setConfirming(false)}
                   size={'sm'}
                   title={'¿Eliminar el ejercicio?'}
                   description={`"${exercise.name}" se borra de tu catálogo. Los entrenamientos que ya lo registraron no cambian.`}
                   footer={<>
                       <Button variant={'ghost'} intent={'neutral'} onClick={() => setConfirming(false)}>Cancelar</Button>
                       <Button intent={'danger'} loading={removing} onClick={() => {
                           // Si falla, el error ya se avisó: el modal se cierra igual.
                           onRemove().catch(() => undefined).finally(() => setConfirming(false));
                       }}>Eliminar</Button>
                   </>}/>
        </PageHeaderBar>
    );
};

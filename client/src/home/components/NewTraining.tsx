import {Link, useNavigate} from "react-router-dom";
import {Button, Heading, Text} from "@consus/react-ui";
import {Routine} from "../../routines/routine.interface";

const newTrainingUrl = (routine?: Routine) => routine?._id ? `/entrenamientos/nuevo?rutina=${routine._id}` : '/entrenamientos/nuevo';

const daysLabel = (routine: Routine) => routine.days.length === 1 ? '1 día' : `${routine.days.length} días`;

/**
 * Crear un entrenamiento, siempre a la vista en escritorio: las rutinas que ya
 * se usaron abren el formulario con esa rutina elegida.
 */
export const NewTrainingCard = ({routines}: { routines: Routine[] }) => {
    const navigate = useNavigate();
    return (
        <aside aria-labelledby={'new-training'}
               className={'sticky top-xlg flex flex-col gap-lg rounded-xl border border-solid border-line-muted bg-surface p-xlg shadow-1'}>
            <div className={'flex flex-col gap-xxs'}>
                <Heading level={2} size={'md'} id={'new-training'}>Nuevo entrenamiento</Heading>
                <Text size={'xs'} color={'muted'} className={'leading-[1.5]'}>Elegí una rutina y se arman las semanas y los días.</Text>
            </div>
            {routines.length > 0 && (
                <div className={'flex flex-col gap-sm'}>
                    <Text tag={'span'} size={'xxs'} weight={'semiBold'} uppercase color={'subtle'} className={'tracking-[.06em]'}>Rutinas usadas</Text>
                    {routines.map(routine => (
                        <Link key={routine._id} to={newTrainingUrl(routine)} aria-label={`Nuevo entrenamiento con ${routine.name}`}
                              className={'flex items-center justify-between gap-sm rounded-md border border-solid border-line-muted px-md py-sm text-fg no-underline hover:border-brand-line hover:bg-brand-soft'}>
                            <span className={'flex min-w-0 flex-col gap-[2px]'}>
                                <Text tag={'span'} size={'xs'} weight={'semiBold'}>{routine.name}</Text>
                                <Text tag={'span'} size={'xxs'} color={'muted'}>{daysLabel(routine)}</Text>
                            </span>
                            <span aria-hidden={true} className={'text-md text-brand-fg'}>→</span>
                        </Link>
                    ))}
                </div>
            )}
            <Button intent={'brand'} fullWidth onClick={() => navigate(newTrainingUrl())}>+ Nuevo entrenamiento</Button>
        </aside>
    );
};

/** En móvil, crear pasa a una franja compacta debajo de "Continuar". */
export const NewTrainingStrip = () => {
    const navigate = useNavigate();
    return (
        <div className={'flex items-center gap-md rounded-xl border border-dashed border-line-strong bg-surface p-lg'}>
            <div className={'flex min-w-0 flex-1 flex-col gap-[2px]'}>
                <Text tag={'span'} size={'sm'} weight={'semiBold'}>Nuevo entrenamiento</Text>
                <Text tag={'span'} size={'xxs'} color={'muted'}>A partir de una rutina</Text>
            </div>
            <Button intent={'brand'} variant={'outline'} size={'sm'} onClick={() => navigate(newTrainingUrl())}>+ Crear</Button>
        </div>
    );
};

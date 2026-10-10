import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {Button, Card, CardSection, Heading, Modal, Text, TrashButton} from "@consus/react-ui";
import {Routine} from "../routine.interface";
import {dayExercises, dayName, isOwnRoutine, routineSummary, serieTypeLabel, setsLine} from "../routine.utils";
import {RoutineBadges} from "./RoutineBadges";
import {useDuplicateRoutine, useRemoveRoutine} from "../routine.hooks";

interface Props {
    routine: Routine;
}

/**
 * La vista previa de la rutina elegida en el listado (diseño 4a): los días con
 * sus ejercicios y series, y las acciones con nombre en vez de iconos sueltos.
 */
export const RoutinePreview = ({routine}: Props) => {
    const navigate = useNavigate();
    const [duplicate, duplicating] = useDuplicateRoutine();
    const [remove, removing] = useRemoveRoutine();
    const [confirming, setConfirming] = useState(false);

    return (
        <Card padding={'none'} clip className={'sticky top-lg'}>
            <CardSection divider={'bottom'} padding={'none'}>
                <div className={'flex items-start justify-between gap-md px-xlg py-lg'}>
                    <div className={'flex min-w-0 flex-col gap-sm'}>
                        <Heading level={2} size={'md'}>{routine.name}</Heading>
                        <div className={'flex flex-wrap items-center gap-sm'}>
                            <RoutineBadges routine={routine} size={'xs'}/>
                            <Text tag={'span'} size={'xs'} color={'muted'}>{routineSummary(routine)}</Text>
                        </div>
                    </div>
                    <div className={'flex flex-none items-center gap-xxs'}>
                        <Button variant={'ghost'} intent={'neutral'} size={'sm'} loading={duplicating} onClick={() => duplicate(routine)}>Duplicar</Button>
                        <Button variant={'ghost'} intent={'neutral'} size={'sm'} onClick={() => navigate(`/rutinas/${routine._id}/editar`)}>Editar</Button>
                        {isOwnRoutine(routine) && (
                            <TrashButton variant={'ghost'} mini aria-label={`Eliminar ${routine.name}`} onClick={() => setConfirming(true)}/>
                        )}
                    </div>
                </div>
            </CardSection>
            <CardSection padding={'none'}>
                <div className={'flex flex-col gap-lg px-xlg py-lg'}>
                    {routine.days.map((day, index) => (
                        <div key={day._id || index} className={'flex flex-col gap-xxs'}>
                            <div className={'flex items-baseline gap-sm border-b border-line-muted pb-xxs'}>
                                <Text tag={'span'} size={'sm'} weight={'bold'}>Día {index + 1}{dayName(day) ? ` · ${dayName(day)}` : ''}</Text>
                                <Text tag={'span'} size={'xs'} color={'subtle'}>{serieTypeLabel(day)}</Text>
                            </div>
                            {dayExercises(day).map((exercise, exerciseIndex) => (
                                <div key={exercise._id || exerciseIndex} className={'flex justify-between gap-lg py-[3px]'}>
                                    <Text tag={'span'} size={'sm'} className={'min-w-0'}>{exercise.base.name}</Text>
                                    <Text tag={'span'} size={'xs'} color={'muted'} className={'flex-none tabular-nums'}>{setsLine(exercise.sets)}</Text>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </CardSection>
            <CardSection tone={'sunken'} padding={'none'}>
                <div className={'flex justify-end px-xlg py-md'}>
                    <Button intent={'brand'} size={'sm'} onClick={() => navigate(`/rutinas/${routine._id}`)}>Ver detalle ›</Button>
                </div>
            </CardSection>

            <Modal open={confirming}
                   onClose={() => setConfirming(false)}
                   size={'sm'}
                   title={'¿Eliminar la rutina?'}
                   description={`"${routine.name}" se borra. Los entrenamientos que ya la usan no cambian.`}
                   footer={<>
                       <Button variant={'ghost'} intent={'neutral'} onClick={() => setConfirming(false)}>Cancelar</Button>
                       <Button intent={'danger'} loading={removing} onClick={() => {
                           // Si falla, el error ya se avisó: el modal se cierra igual.
                           remove(routine._id as string).catch(() => undefined).finally(() => setConfirming(false));
                       }}>Eliminar</Button>
                   </>}/>
        </Card>
    );
};

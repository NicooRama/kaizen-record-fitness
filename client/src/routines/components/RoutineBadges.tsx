import {Badge} from "@consus/react-ui";
import {Routine} from "../routine.interface";
import {isOwnRoutine, routineTypeLabel} from "../routine.utils";

interface Props {
    routine: Routine;
    size?: 'xs' | 'sm';
}

/** Objetivo, tipo y si es del sistema. */
export const RoutineBadges = ({routine, size = 'sm'}: Props) => (
    <>
        {routine.goal && <Badge intent={'neutral'} size={size} shape={'rounded'}>{routine.goal}</Badge>}
        <Badge intent={'brand'} variant={'outline'} size={size} shape={'rounded'}>{routineTypeLabel(routine.type)}</Badge>
        {!isOwnRoutine(routine) && <Badge intent={'info'} variant={'outline'} size={size} shape={'rounded'}>Del sistema</Badge>}
    </>
);

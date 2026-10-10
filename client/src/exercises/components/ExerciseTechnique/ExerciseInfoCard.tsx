import {Card, Description, Heading, Text} from "@consus/react-ui";
import {Exercise} from "../../exercise.interface";
import {joinNames} from "../../exercise.utils";

interface Props {
    exercise: Exercise;
}

/** Músculos, equipo y plan; debajo la descripción y las observaciones si las hay. */
export const ExerciseInfoCard = ({exercise}: Props) => {
    const rows = [
        {label: 'Músculo principal', value: exercise.mainMuscle?.name},
        {label: 'Secundarios', value: joinNames(exercise.secondaryMuscles)},
        {label: 'Equipo', value: joinNames(exercise.requiredEquipments)},
        {label: 'Plan', value: joinNames(exercise.plans)},
    ].filter(row => row.value);
    const observations = exercise.observations.filter(observation => observation.trim());
    const hasDescription = !!exercise.description && exercise.description.replace(/<[^>]*>/g, '').trim().length > 0;

    return (
        <Card padding={'lg'}>
            <div className={'flex flex-col gap-md'}>
                <Heading level={2} size={'sm'}>Músculos y equipo</Heading>
                {rows.length === 0 && <Text size={'sm'} color={'subtle'}>Sin especificar</Text>}
                {rows.map(row => (
                    <div key={row.label} className={'flex flex-col gap-[2px]'}>
                        <Text size={'xxs'} color={'subtle'}>{row.label}</Text>
                        <Text size={'sm'}>{row.value}</Text>
                    </div>
                ))}
                {hasDescription && (
                    <div className={'flex flex-col gap-xs border-t border-line-muted pt-md'}>
                        <Text size={'xxs'} color={'subtle'}>Descripción</Text>
                        <Description content={exercise.description} className={'text-sm'}/>
                    </div>
                )}
                {observations.length > 0 && (
                    <div className={'flex flex-col gap-xs border-t border-line-muted pt-md'}>
                        <Text size={'xxs'} color={'subtle'}>Observaciones</Text>
                        {observations.map((observation, index) => <Text key={index} size={'sm'}>{observation}</Text>)}
                    </div>
                )}
            </div>
        </Card>
    );
};

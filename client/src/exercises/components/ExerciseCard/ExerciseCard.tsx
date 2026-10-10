import {Badge, Card, Heading, Tag, Text} from "@consus/react-ui";
import {Link} from "react-router-dom";
import {Exercise} from "../../exercise.interface";
import {coverImage, exerciseMuscles, joinNames, shortList} from "../../exercise.utils";
import {ExerciseThumbnail} from "../ExerciseThumbnail/ExerciseThumbnail";

interface Props {
    exercise: Exercise;
}

/**
 * Tarjeta de la grilla de ejercicios (diseño 1a): imagen con la acción encima,
 * nombre, músculos como etiquetas y el equipo en el pie. El récord no va acá:
 * queda en el detalle para no cargar el listado.
 */
export const ExerciseCard = ({exercise}: Props) => {
    const equipment = joinNames(exercise.requiredEquipments, ' · ');

    return (
        <Card padding={'none'} clip interactive as={'article'} className={'relative h-full'}>
            <div className={'relative border-b border-line-muted'}>
                <ExerciseThumbnail src={coverImage(exercise)} alt={''} className={'aspect-[4/3]'}/>
                {exercise.action && (
                    <Badge intent={'neutral'} variant={'solid'} size={'xs'} shape={'rounded'} className={'absolute top-md left-md'}>
                        {exercise.action.name}
                    </Badge>
                )}
            </div>
            <div className={'flex flex-1 flex-col gap-md p-lg'}>
                <Heading level={3} size={'sm'} lines={2} leading={'snug'}>
                    {/* El link cubre la tarjeta entera (::after), así toda la tarjeta
                        es clickeable sin anidar contenido interactivo en un <a>. */}
                    <Link to={`/ejercicios/${exercise._id}`}
                          className={'text-inherit no-underline after:absolute after:inset-0 after:content-[""]'}>
                        {exercise.name}
                    </Link>
                </Heading>
                <div className={'flex flex-wrap gap-xxs'}>
                    {shortList(exerciseMuscles(exercise)).map(muscle => (
                        <Tag key={muscle} size={'sm'} variant={'outline'}>{muscle}</Tag>
                    ))}
                </div>
                <div className={'mt-auto flex min-w-0 flex-col gap-[2px] border-t border-line-muted pt-md'}>
                    <Text size={'xxs'} color={'subtle'}>Equipo</Text>
                    <Text size={'xs'} color={'muted'} truncate>{equipment || 'Sin equipo'}</Text>
                </div>
            </div>
        </Card>
    );
};

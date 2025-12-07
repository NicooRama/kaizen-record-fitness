import { GridContainer, Text } from '@consus/react-ui';
import { Exercise } from '../../exercise.interface';
import { useExerciseInformationItems } from '../../exercise.hooks';

interface ExerciseInformationItemsProps {
    exercise: Exercise | undefined;
}

export const ExerciseInformationItems = ({ exercise }: ExerciseInformationItemsProps) => {
    const informationItems = useExerciseInformationItems(exercise);

    return (
        <GridContainer columns={2} gap='xs'>
            {
                informationItems.map(({ title, content }) => (
                    <>
                        <Text size='sm' weight='semiBold' key={title}>{title}</Text>
                        <Text size='sm' key={`${title}-content`} color={content && content !== 'Sin especificar' ? 'solid' : 'fade'}>
                            {content}
                        </Text>
                    </>
                ))
            }
        </GridContainer>
    )
}

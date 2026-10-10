import {Card, CardSection, Heading, Tag, Text} from "@consus/react-ui";
import {formatSet, Session} from "../../exercise.progress";
import {formatRelativeDate, formatShortDate} from "../../../shared/utils/date.utils";
import {formatKg} from "../../../shared/utils/number.utils";

interface Props {
    sessions: Session[];
    limit?: number;
}

/**
 * Los últimos entrenamientos del ejercicio, del más nuevo al más viejo. La mejor
 * serie de cada sesión (por 1RM estimado) va resaltada.
 */
export const ExerciseSessions = ({sessions, limit = 5}: Props) => {
    const latest = sessions.slice(-limit).reverse();

    return (
        <Card padding={'none'} clip>
            <CardSection padding={'lg'} className={'pb-md'}>
                <Heading level={2} size={'sm'}>Últimos {limit} entrenamientos</Heading>
            </CardSection>
            {latest.length === 0 && (
                <CardSection divider={'top'} padding={'lg'}>
                    <Text size={'sm'} color={'subtle'}>Cuando registres este ejercicio en un entrenamiento, vas a ver acá cada sesión.</Text>
                </CardSection>
            )}
            {latest.map(session => (
                // El padding va en un div propio: un `px-*` sin variante en el
                // className pierde contra el padding que trae CardSection (ver la
                // nota de orden de capas en src/index.css).
                <CardSection key={session.id} divider={'top'} padding={'none'}>
                    <div className={'flex flex-wrap items-center gap-x-lg gap-y-sm px-lg py-md'}>
                    <div className={'flex w-[84px] flex-none flex-col gap-[2px]'}>
                        <Text size={'sm'} weight={'semiBold'}>{formatShortDate(session.date)}</Text>
                        <Text size={'xxs'} color={'subtle'}>{formatRelativeDate(session.date)}</Text>
                    </div>
                    <div className={'flex flex-[1_1_200px] flex-wrap gap-xxs'}>
                        {session.sets.map((set, index) => {
                            const isBest = index === session.bestSetIndex;
                            return (
                                <Tag key={index} size={'sm'} variant={isBest ? 'soft' : 'outline'} intent={isBest ? 'brand' : 'neutral'}>
                                    {formatSet(set)}
                                </Tag>
                            );
                        })}
                    </div>
                    <Text size={'xs'} color={'muted'} className={'flex-none tabular-nums'}>
                        {session.volume > 0 ? formatKg(session.volume) : ''}
                    </Text>
                    </div>
                </CardSection>
            ))}
        </Card>
    );
};

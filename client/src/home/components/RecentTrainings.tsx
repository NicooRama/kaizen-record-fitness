import {Link} from "react-router-dom";
import {Heading, Text} from "@consus/react-ui";
import {Training} from "../../trainings/training.interface";
import {lastActivity} from "../../trainings/training.utils";
import {formatUpdated, progressLine} from "../home.utils";

const RecentTrainingItem = ({training}: { training: Training }) => {
    const activity = lastActivity(training);
    return (
        <Link to={`/entrenamientos/${training._id}`}
              className={'flex flex-col gap-sm rounded-lg border border-solid border-line-muted bg-surface px-lg py-md text-fg no-underline hover:border-line-strong'}>
            <span className={'flex items-center justify-between gap-sm'}>
                <Text tag={'span'} size={'md'} weight={'semiBold'} className={'min-w-0'}>{training.name}</Text>
                {activity && <Text tag={'span'} size={'xxs'} color={'subtle'} className={'flex-none'}>{formatUpdated(activity)}</Text>}
            </span>
            <Text tag={'span'} size={'xs'} color={'muted'}>{[training.routine?.name, progressLine(training)].filter(Boolean).join(' · ')}</Text>
        </Link>
    );
};

/** "Modificados recientemente": los que siguen al de "Continuar", con un acceso al listado completo. */
export const RecentTrainings = ({trainings}: { trainings: Training[] }) => (
    <section aria-labelledby={'recent-trainings'} className={'flex flex-col gap-md'}>
        <div className={'flex items-baseline justify-between gap-md'}>
            <Heading level={2} size={'md'} id={'recent-trainings'}>Modificados recientemente</Heading>
            <Link to={'/entrenamientos'} className={'text-xs font-semibold text-brand-fg no-underline hover:underline'}>Ver todos</Link>
        </div>
        <div className={'flex flex-col gap-sm'}>
            {trainings.map(training => <RecentTrainingItem key={training._id} training={training}/>)}
        </div>
    </section>
);

import {useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import {
    Button,
    Description,
    EmptyState,
    Heading,
    PageContainer,
    PageHeaderBar,
    SkeletonSquare,
    SkeletonText,
    Text,
} from "@consus/react-ui";
import {useDuplicateRoutine, useRoutine} from "./routine.hooks";
import {BackLink} from "../shared/components/BackLink";
import {dayExercises, dayName, dayTitle, routineSummary} from "./routine.utils";
import {DayTabs} from "../shared/components/DayTabs";
import {RoutineBadges} from "./components/RoutineBadges";
import {RoutineDayView} from "./components/RoutineDayView/RoutineDayView";
import {PageTitle} from "../shared/components/PageTitle";

const hasText = (html?: string) => !!html && html.replace(/<[^>]*>/g, '').trim().length > 0;

/** Detalle de rutina (diseño 3a): una pestaña por día. */
export const RoutineDetailsPage = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    const [routine, loading] = useRoutine(id);
    const [duplicate, duplicating] = useDuplicateRoutine();
    const [activeDay, setActiveDay] = useState(0);

    if (loading) {
        return (
            <PageContainer>
                <div className={'mx-auto flex w-full max-w-[1080px] flex-col gap-lg py-xlg'}>
                    <SkeletonText size={'xlg'} width={'40%'}/>
                    <SkeletonSquare width={'100%'} height={44}/>
                    <SkeletonSquare width={'100%'} height={320}/>
                </div>
            </PageContainer>
        );
    }

    if (!routine) {
        return (
            <PageContainer className={'py-xlg'}>
                <BackLink to={'/rutinas'}>Rutinas</BackLink>
                <EmptyState title={'No encontramos la rutina'} description={'Puede que se haya eliminado.'}/>
            </PageContainer>
        );
    }

    const day = routine.days[Math.min(activeDay, routine.days.length - 1)];

    return (
        <PageContainer rhythm={'none'}>
            <PageTitle title={routine.name}/>
            <PageHeaderBar sticky={'never'}>
                <div className={'mx-auto flex w-full max-w-[1080px] flex-col gap-md'}>
                    <BackLink to={'/rutinas'}>Rutinas</BackLink>
                    <div className={'flex flex-wrap items-start justify-between gap-md'}>
                        <div className={'flex flex-col gap-sm'}>
                            <Heading level={1} size={'xlg'}>{routine.name}</Heading>
                            <div className={'flex flex-wrap items-center gap-sm'}>
                                <RoutineBadges routine={routine}/>
                                <Text tag={'span'} size={'xs'} color={'muted'}>{routineSummary(routine)}</Text>
                            </div>
                        </div>
                        <div className={'flex gap-sm'}>
                            <Button variant={'outline'} intent={'neutral'} size={'sm'} loading={duplicating} onClick={() => duplicate(routine)}>Duplicar</Button>
                            <Button intent={'brand'} size={'sm'} onClick={() => navigate(`/rutinas/${routine._id}/editar`)}>Editar</Button>
                        </div>
                    </div>
                    {hasText(routine.description) && (
                        <Description content={routine.description as string} className={'max-w-[680px] text-sm text-fg-muted'}/>
                    )}
                    {routine.days.length > 0 && (
                        <DayTabs label={'Días'}
                                 background={'surface'}
                                 value={day._id || String(activeDay)}
                                 onChange={value => setActiveDay(routine.days.findIndex((item, index) => (item._id || String(index)) === value))}
                                 tabs={routine.days.map((item, index) => ({
                                     id: item._id || String(index),
                                     label: `Día ${index + 1}`,
                                     title: dayName(item) || undefined,
                                     count: dayExercises(item).length,
                                 }))}/>
                    )}
                </div>
            </PageHeaderBar>

            <div className={'mx-auto w-full max-w-[1080px] pt-lg pb-x1'}>
                {day
                    ? <RoutineDayView day={day} title={dayTitle(day, routine.days.indexOf(day))}/>
                    : <EmptyState title={'La rutina no tiene días'}/>}
            </div>
        </PageContainer>
    );
};

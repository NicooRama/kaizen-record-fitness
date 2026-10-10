import {useMemo, useState} from "react";
import {useParams} from "react-router-dom";
import {EmptyState, PageContainer, SegmentedControl, SkeletonSquare, SkeletonText, Card, Heading, Text} from "@consus/react-ui";
import {useExercise, useRemoveExercise} from "./exercise.hooks";
import {useTrainingExerciseHistory} from "../trainings/training.hooks";
import {toSessions} from "./exercise.progress";
import {useIsMobile} from "../shared/hooks/useIsMobile";
import {ExerciseDetailsHeader} from "./components/ExerciseDetails/ExerciseDetailsHeader";
import {ExerciseStats} from "./components/ExerciseProgress/ExerciseStats";
import {ExerciseProgressChart} from "./components/ExerciseProgress/ExerciseProgressChart";
import {ExerciseSessions} from "./components/ExerciseProgress/ExerciseSessions";
import {ExerciseTechnique} from "./components/ExerciseTechnique/ExerciseTechnique";
import {ExerciseInfoCard} from "./components/ExerciseTechnique/ExerciseInfoCard";
import {ExerciseMediaGallery} from "./components/ExerciseTechnique/ExerciseMediaGallery";
import {BackLink} from "../shared/components/BackLink";
import {PageTitle} from "../shared/components/PageTitle";

type MobileTab = 'progress' | 'technique' | 'info';

const mobileTabs: { value: MobileTab, label: string }[] = [
    {value: 'progress', label: 'Progreso'},
    {value: 'technique', label: 'Técnica'},
    {value: 'info', label: 'Info'},
];

const DetailsSkeleton = () => (
    <div className={'flex flex-col gap-lg py-xlg'}>
        <SkeletonText size={'lg'} width={'40%'}/>
        <SkeletonText size={'sm'} width={'25%'}/>
        <div className={'grid gap-lg md:grid-cols-2'}>
            <SkeletonSquare width={'100%'} height={320}/>
            <SkeletonSquare width={'100%'} height={320}/>
        </div>
    </div>
);

/**
 * Detalle de ejercicio (diseño 3b): en escritorio la técnica a la izquierda y el
 * progreso, dominante, a la derecha. En móvil pestañas Progreso / Técnica / Info
 * para no scrollear de más.
 */
export const ExerciseDetailsPage = () => {
    const {id} = useParams();
    const isMobile = useIsMobile();
    const [tab, setTab] = useState<MobileTab>('progress');
    const [exercise, loading] = useExercise(id);
    const [history] = useTrainingExerciseHistory(id);
    const [removeExercise, removing] = useRemoveExercise();

    const sessions = useMemo(() => toSessions(history), [history]);

    if (loading) {
        return <PageContainer><DetailsSkeleton/></PageContainer>;
    }

    if (!exercise) {
        return (
            <PageContainer className={'py-xlg'}>
                <BackLink to={'/ejercicios'}>Ejercicios</BackLink>
                <EmptyState title={'No encontramos el ejercicio'} description={'Puede que se haya eliminado.'}/>
            </PageContainer>
        );
    }

    // Sin entrenamientos registrados, tres tarjetas con guiones y gráficos vacíos
    // pesan más que el resto de la página: va una sola que explica qué va a aparecer.
    const progress = sessions.length === 0 ? (
        <Card padding={'lg'}>
            <div className={'flex flex-col gap-xs'}>
                <Heading level={2} size={'sm'}>Progreso</Heading>
                <Text size={'sm'} color={'subtle'} pretty>
                    Todavía no lo registraste en ningún entrenamiento. Cuando lo hagas, acá vas a ver tu récord,
                    cómo evoluciona la carga y tus últimas sesiones.
                </Text>
            </div>
        </Card>
    ) : (
        <div className={'flex min-w-0 flex-col gap-lg'}>
            <ExerciseStats sessions={sessions} size={isMobile ? 'sm' : 'lg'}/>
            <ExerciseProgressChart sessions={sessions}/>
            <ExerciseSessions sessions={sessions}/>
        </div>
    );

    return (
        <PageContainer rhythm={'none'}>
            <PageTitle title={exercise.name}/>
            <ExerciseDetailsHeader exercise={exercise} onRemove={() => removeExercise(exercise._id as string)} removing={removing}>
                {isMobile && (
                    <SegmentedControl label={'Secciones del ejercicio'} variant={'pill'} fullWidth
                                      value={tab} onChange={setTab} options={mobileTabs}/>
                )}
            </ExerciseDetailsHeader>

            <div className={'mx-auto w-full max-w-[1280px] pt-lg pb-x1'}>
                {isMobile ? (
                    <div className={'flex flex-col gap-lg'}>
                        {/* Las imágenes y videos son lo que identifica al ejercicio: en
                            pantallas angostas van arriba de todo, en cualquier pestaña,
                            en vez de quedar escondidos en "Técnica". */}
                        <ExerciseMediaGallery exercise={exercise} layout={'strip'}/>
                        {tab === 'progress' && progress}
                        {tab === 'technique' && <ExerciseTechnique exercise={exercise} showMedia={false}/>}
                        {tab === 'info' && <ExerciseInfoCard exercise={exercise}/>}
                    </div>
                ) : (
                    <div className={'grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] items-start gap-lg'}>
                        <ExerciseTechnique exercise={exercise}/>
                        {/* Músculos y equipo va con el progreso: así las dos columnas quedan
                            parejas aunque el ejercicio no tenga entrenamientos ni técnica cargada. */}
                        <div className={'flex min-w-0 flex-col gap-lg'}>
                            {progress}
                            <ExerciseInfoCard exercise={exercise}/>
                        </div>
                    </div>
                )}
            </div>
        </PageContainer>
    );
};

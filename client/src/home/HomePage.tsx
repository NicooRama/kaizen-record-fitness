import {useMemo} from "react";
import {useNavigate} from "react-router-dom";
import {Button, EmptyState, Heading, PageContainer, SkeletonSquare, Text} from "@consus/react-ui";
import {useTrainings} from "../trainings/training.hooks";
import {useRoutines} from "../routines/routine.hooks";
import {useUserData} from "../authentication/authentication.hooks";
import {useIsMobile} from "../shared/hooks/useIsMobile";
import {byRecentActivity, formatLongDate, usedRoutines} from "./home.utils";
import {ContinueCard} from "./components/ContinueCard";
import {RecentTrainings} from "./components/RecentTrainings";
import {NewTrainingCard, NewTrainingStrip} from "./components/NewTraining";
import {PageTitle} from "../shared/components/PageTitle";

const RECENT_COUNT = 4;

/**
 * Inicio (diseño 1a "Continuar y crear"): el último entrenamiento modificado
 * ocupa el lugar principal y lleva directo al próximo día a registrar; abajo,
 * los demás modificados recientemente. Crear uno nuevo queda siempre a la
 * vista, con atajos a las rutinas ya usadas; en móvil es una franja compacta.
 */
export const HomePage = () => {
    const navigate = useNavigate();
    const isMobile = useIsMobile();
    const user = useUserData();
    const [trainings, loadingTrainings] = useTrainings();
    const [routines] = useRoutines();

    const sorted = useMemo(() => byRecentActivity(trainings), [trainings]);
    const shortcuts = useMemo(() => usedRoutines(trainings, routines), [trainings, routines]);
    const [last, ...rest] = sorted;
    const recent = rest.slice(0, RECENT_COUNT);

    return (
        <PageContainer rhythm={'none'}>
            <PageTitle title={'Inicio'}/>
            <div className={'mx-auto flex w-full max-w-[1180px] flex-col gap-xlg pt-xlg pb-x1'}>
                <div className={'flex flex-col gap-xxs'}>
                    <Text tag={'span'} size={'xs'} color={'muted'}>{formatLongDate(new Date())}</Text>
                    <Heading level={1} size={'xlg'}>{user?.username ? `Hola, ${user.username}` : 'Hola'}</Heading>
                </div>

                {loadingTrainings ? (
                    <div className={'flex items-start gap-xlg'}>
                        <div className={'flex flex-[2_1_520px] flex-col gap-xlg'}>
                            <SkeletonSquare width={'100%'} height={230}/>
                            <SkeletonSquare width={'100%'} height={260}/>
                        </div>
                        {!isMobile && <div className={'flex-[1_1_300px]'}><SkeletonSquare width={'100%'} height={300}/></div>}
                    </div>
                ) : (
                    <div className={'flex flex-wrap items-start gap-xlg'}>
                        <div className={'flex min-w-0 flex-[2_1_520px] flex-col gap-xlg'}>
                            {last ? (
                                <ContinueCard training={last}/>
                            ) : (
                                <EmptyState title={'Todavía no tenés entrenamientos'}
                                            description={'Elegí una rutina y se arman las semanas y los días para ir registrando.'}
                                            action={isMobile ? <Button intent={'brand'} onClick={() => navigate('/entrenamientos/nuevo')}>Nuevo entrenamiento</Button> : undefined}/>
                            )}
                            {isMobile && last && <NewTrainingStrip/>}
                            {recent.length > 0 && <RecentTrainings trainings={recent}/>}
                        </div>
                        {!isMobile && (
                            <div className={'min-w-0 flex-[1_1_300px] self-stretch'}>
                                <NewTrainingCard routines={shortcuts}/>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </PageContainer>
    );
};


import {useRemoveRoutine, useRoutines, useSelectedRoutine} from "./routine.hooks";
import {Routine} from "./routine.interface";
import {RoutineCard} from "./components/RoutineCard";
import {usePageHooks} from "../core/page.hooks";
import {Container, SkeletonCard, SkeletonLoader} from '@consus/react-ui';
import {ApiPageContainer, EntityDetails} from '../shared/components/apiList.layout';
import {useParams} from "react-router-dom";
import {history} from "../shared/history";
import {RoutineList} from "./components/RoutineList";
import {CardListSkeleton} from "../shared/lib/@consus/react-ui/CardListSkeleton";

export const RoutinePage = () => {
    const params = useParams<{ id: string }>();
    const [routines, loading] = useRoutines();
    const {cleanFilters, viewDetails} = usePageHooks('rutinas');
    const [selectedRoutine, loadingRoutine] = useSelectedRoutine(params.id);
    const [removeRoutine] = useRemoveRoutine();

    const selectRoutine = (routine: Routine) => {
        history.push(`/rutinas/${routine._id}`)
    };

    const handleRemoveRoutine = async (routine: Routine) => {
        await removeRoutine(routine._id as string);
        history.push(`/rutinas`)
    }

    const onDetailsClick = () => {
        history.push(`/rutinas/${selectedRoutine._id}/detalle`);
    }

    const onCopyClick = () => {
        history.push(`/rutinas/${selectedRoutine._id}/copiar`);
    }

    return (<Container>
        <ApiPageContainer>
            <SkeletonLoader loading={loading} skeleton={<CardListSkeleton quantity={7} cardHeight={'66px'} />}>
                <RoutineList routines={routines}
                             onRoutineClick={selectRoutine}
                             selectedRoutine={selectedRoutine}
                             onRemoveRoutineClick={handleRemoveRoutine}
                />
            </SkeletonLoader>
            <SkeletonLoader loading={loadingRoutine} skeleton={<SkeletonCard height={'500px'}/>}>
                <EntityDetails>
                    {
                        selectedRoutine && <RoutineCard routine={selectedRoutine}
                                                        onDetailsClick={onDetailsClick}
                                                        onRemove={handleRemoveRoutine}
                                                        onCopyClick={onCopyClick}
                        />
                    }
                </EntityDetails>
            </SkeletonLoader>
        </ApiPageContainer>
    </Container>)
};

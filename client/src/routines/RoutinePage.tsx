import {useRemoveRoutine, useRoutines, useSelectedRoutine} from "./routine.hooks";
import {Routine} from "./routine.interface";
import {RoutineCard} from "./components/RoutineCard";
import {
    Container,
    FlexContainer,
    GridContainer,
    mobileMediaQuery,
    SkeletonCard,
    SkeletonLoader,
    Text
} from '@consus/react-ui';
import {ApiPageContainer, EntityDetails} from '../shared/components/apiList.layout';
import {useParams} from "react-router-dom";
import {history} from "../shared/history";
import {RoutineList} from "./components/RoutineList";
import styled from "styled-components";
import {CardListSkeleton} from "../shared/lib/@consus/react-ui/CardListSkeleton";
import {useGridData} from "../shared/lib/@consus/react-ui/GridData/GridEmptyState/useGridData";
import {GridEmptyStateConnected} from "../shared/lib/@consus/react-ui/GridData/GridEmptyState/GridEmptyStateConnected";
import {GridHeader} from "../shared/lib/@consus/react-ui/GridData/GridHeader/GridHeader";
import {
    faClock,
    faSortAlphaDown,
    faSortAlphaUp
} from "@fortawesome/free-solid-svg-icons";
import {PageTitle} from "../shared/lib/@consus/react-ui/GridData/PageTitle/PageTitle";
import {FilterName} from "../shared/lib/@consus/react-ui/filters/FilterName";

const StyledApiPageContainer = styled(ApiPageContainer)`
    grid-template-columns: 1fr 2fr;

    ${mobileMediaQuery} {
        grid-template-columns: 1fr;
    }
`

const sortOptions = [
    {value: '-updatedAt', label: 'Última actualización (reciente primero)', icon: faClock},
    {value: 'updatedAt', label: 'Última actualización (antiguo primero)', icon: faClock},
    {value: 'name', label: 'Nombre (A-Z)', icon: faSortAlphaDown},
    {value: '-name', label: 'Nombre (Z-A)', icon: faSortAlphaUp},
];

export const RoutinePage = () => {
    const params = useParams<{ id: string }>();
    const [routines, loading] = useRoutines();
    const {isEmpty} = useGridData({
        items: routines,
        loading
    })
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
        <GridContainer gap='lg'>
            <PageTitle>Rutinas</PageTitle>
            <FlexContainer gap='md' direction='column'>
                <FlexContainer direction='column' gap='xs'>
                    <FilterName/>
                </FlexContainer>
                <GridHeader itemsCount={routines.length} itemsText={'rutinas'}
                            sortOptions={sortOptions}
                            defaultSortOption={'name'}
                />
                {
                    isEmpty ? <GridEmptyStateConnected
                            title={'No se ha encontrado ninguna rutina para los filtros seleccionados.'}/> :
                        <StyledApiPageContainer>
                            <SkeletonLoader loading={loading}
                                            skeleton={<CardListSkeleton quantity={7} cardHeight={'66px'}/>}>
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
                        </StyledApiPageContainer>
                }
            </FlexContainer>
        </GridContainer>
    </Container>)
};

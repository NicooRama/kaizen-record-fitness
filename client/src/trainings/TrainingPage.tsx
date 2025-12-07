import {useRemoveTraining, useSelectedTraining, useTrainings} from "./training.hooks";
import {Training} from "./training.interface";
import {TrainingCard} from "./components/TrainingCard";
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
import {TrainingList} from "./components/TrainingList";
import styled from "styled-components";
import {CardListSkeleton} from "../shared/lib/@consus/react-ui/CardListSkeleton";
import {useGridData} from "../shared/lib/@consus/react-ui/GridData/GridEmptyState/useGridData";
import {GridEmptyStateConnected} from "../shared/lib/@consus/react-ui/GridData/GridEmptyState/GridEmptyStateConnected";
import {GridHeader} from "../shared/lib/@consus/react-ui/GridData/GridHeader/GridHeader";
import {
    faCalendarAlt,
    faClock,
    faSortAlphaDown,
    faSortAlphaUp,
    faSortAmountDown,
    faSortAmountUp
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
    {value: 'startDate', label: 'Fecha de inicio (antiguo primero)', icon: faCalendarAlt},
    {value: '-startDate', label: 'Fecha de inicio (reciente primero)', icon: faCalendarAlt},
    {value: 'routine.name', label: 'Nombre de rutina (A-Z)', icon: faSortAmountDown},
    {value: '-routine.name', label: 'Nombre de rutina (Z-A)', icon: faSortAmountUp},
];

export const TrainingPage = () => {
    const params = useParams<{ id: string }>();
    const [trainings, loading] = useTrainings();
    const {isEmpty} = useGridData({
        items: trainings,
        loading
    })
    const [selectedTraining, loadingTraining] = useSelectedTraining(params.id);
    const [removeTraining] = useRemoveTraining();

    const selectTraining = (training: Training) => {
        history.push(`/entrenamientos/${training._id}`)
    };

    const handleRemoveTraining = async (training: Training) => {
        await removeTraining(training._id as string);
        history.push(`/entrenamientos`)
    }

    const onContinueClick = () => {
        history.push(`/entrenamientos/${selectedTraining._id}/seguimiento`);
    }

    return (<Container>
        <GridContainer gap='lg'>
            <PageTitle>Entrenamientos</PageTitle>
            <FlexContainer gap='md' direction='column'>
                <FlexContainer direction='column' gap='xs'>
                    <GridContainer columns={2}>
                        <FilterName/>
                        <FilterName queryKey='routineName' placeholder={'Buscar por rutina...'}/>
                    </GridContainer>
                </FlexContainer>
                <GridHeader itemsCount={trainings.length} itemsText={'entrenamientos'}
                            sortOptions={sortOptions}
                            defaultSortOption={'-updatedAt'}
                />
                {
                    isEmpty ? <GridEmptyStateConnected
                            title={'No se ha encontrado ningun entrenamiento para los filtros seleccionados.'}/> :
                        <StyledApiPageContainer>
                            <SkeletonLoader loading={loading}
                                            skeleton={<CardListSkeleton quantity={7} cardHeight={'54px'}/>}>
                                <TrainingList trainings={trainings}
                                              onTrainingClick={selectTraining}
                                              selectedTraining={selectedTraining}
                                              onRemoveTrainingClick={handleRemoveTraining}
                                />
                            </SkeletonLoader>
                            <SkeletonLoader loading={loadingTraining} skeleton={<SkeletonCard height={'500px'}/>}>
                                <EntityDetails>
                                    {
                                        selectedTraining && <TrainingCard training={selectedTraining}
                                                                          onContinueClick={onContinueClick}
                                                                          onRemove={handleRemoveTraining}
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

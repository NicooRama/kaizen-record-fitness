
import { useRemoveTraining, useSelectedTraining, useTrainings } from "./training.hooks";
import { Training } from "./training.interface";
import { TrainingCard } from "./components/TrainingCard";
import { Container, mobileMediaQuery, SkeletonCard, SkeletonLoader, GridContainer } from '@consus/react-ui';
import { ApiPageContainer, EntityDetails } from '../shared/components/apiList.layout';
import { useParams } from "react-router-dom";
import { history } from "../shared/history";
import { TrainingList } from "./components/TrainingList";
import styled from "styled-components";
import { CardListSkeleton } from "../shared/lib/@consus/react-ui/CardListSkeleton";
import { TrainingFilterName } from "./components/TrainingFilterName";
import { TrainingFilterRoutineName } from "./components/TrainingFilterRoutineName";
import { TrainingSortSelector } from "./components/TrainingSortSelector";
import { Text } from '@consus/react-ui';
import { FlexContainer } from '@consus/react-ui';

const GridHeader = styled(FlexContainer)`
    justify-content: space-between;
    align-items: center;
    width: 100%;
`

const StyledTrainingSortSelector = styled(TrainingSortSelector)`
    max-width: 320px;

    ${mobileMediaQuery} {
        max-width: 150px;
    }
`

const FiltersContainer = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: ${({ theme }: any) => theme.spacing.md}px;
    background: ${({ theme }: any) => theme.colors.gray.normal};
    border-radius: 8px;

    ${mobileMediaQuery} {
        grid-template-columns: 1fr;
        gap: ${({ theme }: any) => theme.spacing.sm}px;
    }
`;

const StyledApiPageContainer = styled(ApiPageContainer)`
    grid-template-columns: 1fr 2fr;

    ${mobileMediaQuery} {
        grid-template-columns: 1fr;
    }
`

export const TrainingPage = () => {
    const params = useParams<{ id: string }>();
    const [trainings, loading] = useTrainings();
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
            <Text size='xlg' weight='bold'>Entrenamientos</Text>
            <FlexContainer gap='md' direction='column'>
                <FlexContainer direction='column' gap='xs'>
                    <Text size='md'>Filtros</Text>
                    <GridContainer columns={2}>
                        <TrainingFilterName />
                        <TrainingFilterRoutineName />
                    </GridContainer>
                </FlexContainer>
                <GridHeader>
                    <Text size='sm' tag='span'><Text weight='semiBold' tag='span'>{trainings?.length || 0}</Text> entrenamientos</Text>
                    <StyledTrainingSortSelector />
                </GridHeader>
                <StyledApiPageContainer>
                    <SkeletonLoader loading={loading} skeleton={<CardListSkeleton quantity={7} cardHeight={'54px'} />}>
                        <TrainingList trainings={trainings}
                            onTrainingClick={selectTraining}
                            selectedTraining={selectedTraining}
                            onRemoveTrainingClick={handleRemoveTraining}
                        />
                    </SkeletonLoader>
                    <SkeletonLoader loading={loadingTraining} skeleton={<SkeletonCard height={'500px'} />}>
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
            </FlexContainer>
        </GridContainer>
    </Container>)
};

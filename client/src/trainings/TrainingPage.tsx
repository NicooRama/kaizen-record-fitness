
import {useRemoveTraining, useSelectedTraining, useTrainings} from "./training.hooks";
import {Training} from "./training.interface";
import {TrainingCard} from "./components/TrainingCard";
import {Container, mobileMediaQuery, SkeletonCard, SkeletonLoader} from '@consus/react-ui';
import {ApiPageContainer, EntityDetails} from '../shared/components/apiList.layout';
import {useParams} from "react-router-dom";
import {history} from "../shared/history";
import {TrainingList} from "./components/TrainingList";
import styled from "styled-components";
import {CardListSkeleton} from "../shared/lib/@consus/react-ui/CardListSkeleton";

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
        <StyledApiPageContainer>
            <SkeletonLoader loading={loading} skeleton={<CardListSkeleton quantity={7} cardHeight={'54px'} />}>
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
    </Container>)
};

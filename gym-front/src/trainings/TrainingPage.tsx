/** @jsxImportSource @emotion/react */
import {useRemoveTraining, useTrainings, useSelectedTraining} from "./training.hooks";
import {Training} from "./training.interface";
import {TrainingCard} from "./components/TrainingCard";
import {usePageHooks} from "../core/page.hooks";
import {Container, SkeletonLoader} from '@consus/react-ui-v2';
import {ApiPageContainer, EntityDetails} from '../shared/components/apiList.layout';
import {useParams} from "react-router-dom";
import {history} from "../shared/history";
import {TrainingList} from "./components/TrainingList";

export const TrainingPage = () => {
    const params = useParams<{ id: string }>();
    const [trainings, loading] = useTrainings();
    const {cleanFilters, viewDetails} = usePageHooks('entrenamientos');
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
        <ApiPageContainer>
            <SkeletonLoader loading={loading} skeleton={<div></div>}>
                <TrainingList trainings={trainings}
                             onTrainingClick={selectTraining}
                             selectedTraining={selectedTraining}
                             onRemoveTrainingClick={handleRemoveTraining}
                />
            </SkeletonLoader>
            <SkeletonLoader loading={loadingTraining} skeleton={<div/>}>
                <EntityDetails>
                    {
                        selectedTraining && <TrainingCard training={selectedTraining}
                                                        onContinueClick={onContinueClick}
                                                        onRemove={handleRemoveTraining}
                        />
                    }
                </EntityDetails>
            </SkeletonLoader>
        </ApiPageContainer>
    </Container>)
};

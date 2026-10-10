import {useParams} from "react-router-dom";
import {EmptyState, PageContainer, SkeletonSquare, SkeletonText} from "@consus/react-ui";
import {useTraining} from "./training.hooks";
import {BackLink} from "../shared/components/BackLink";
import {TrainingDetailsView} from "./components/TrainingDetails/TrainingDetailsView";
import {PageTitle} from "../shared/components/PageTitle";

export const TrainingDetailsPage = () => {
    const {id} = useParams();
    const [training, loading] = useTraining(id);

    if (loading) {
        return (
            <PageContainer>
                <div className={'mx-auto flex w-full max-w-[1080px] flex-col gap-lg py-xlg'}>
                    <SkeletonText size={'xlg'} width={'40%'}/>
                    <SkeletonSquare width={'100%'} height={64}/>
                    <SkeletonSquare width={'100%'} height={280}/>
                </div>
            </PageContainer>
        );
    }

    if (!training) {
        return (
            <PageContainer className={'py-xlg'}>
                <BackLink to={'/entrenamientos'}>Entrenamientos</BackLink>
                <EmptyState title={'No encontramos el entrenamiento'} description={'Puede que se haya eliminado.'}/>
            </PageContainer>
        );
    }

    // El key reinicia la semana elegida al cambiar de entrenamiento.
    return (
        <PageContainer rhythm={'none'}>
            <PageTitle title={training.name}/>
            <TrainingDetailsView key={training._id} training={training}/>
        </PageContainer>
    );
};

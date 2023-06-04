/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {Container, SkeletonLoader, VerticalDivider} from "@consus/react-ui-v2";
import {useHistory, useParams} from "react-router-dom";
import {useTrainingExerciseHistory} from "./training.hooks";
import {
    TrainingExerciseHistoryPageSkeleton
} from "./components/TrainingExerciseHistory/TrainingExerciseHistoryPageSkeleton";
import {ExerciseDetailsPageContainer} from "../exercises/components/ExerciseDetailsPage/ExerciseDetailsPageContainer";
import {ExerciseDetailsPageContent} from "../exercises/components/ExerciseDetailsPage/ExerciseDetailsPageContent";
import {
    ExerciseDetailsPageInformation
} from "../exercises/components/ExerciseDetailsPage/ExerciseDetailsPageInformation";
import {ExerciseDetailsMedia} from "../exercises/components/ExerciseDetailsPage/ExerciseDetailsMedia";
import {ExerciseInstructionsDetails} from "../exercises/components/ExerciseDetailsPage/ExerciseInstructionsDetails";
import {ExerciseDetailsHeader} from "../exercises/components/ExerciseDetailsPage/ExerciseDetailsHeader";
import {useCallback, useEffect, useState} from "react";
import {queryParamsObjectToString} from "../core/router.utils";
import {useQueryParamValue} from "../core/router.hooks";
import {Switcher} from "../shared/lib/@consus/react-ui-v2/Switcher";
import {TrainingExerciseHistoryDetails} from "./components/TrainingExerciseHistory/TrainingExerciseHistoryDetails";

interface Props {
}

export const TrainingExerciseHistoryPage = ({}: Props) => {
    const {baseId} = useParams<{baseId: string}>();
    const [trainingExerciseHistory, loading] = useTrainingExerciseHistory(baseId);
    const exercise = trainingExerciseHistory?.base;

    const history = useHistory();
    const viewType = useQueryParamValue('viewType') as 'history' | 'instructions' | undefined;
    const [view, setView] = useState('history');

    useEffect(() => {
        setView(viewType || 'history');
    }, [viewType])

    const changeView = (viewType: string) => {
        history.push({
            search: queryParamsObjectToString({viewType})
        })
    };

    //TODO: agregar observaciones del historial al apartado de instrucciones

    return (
        <SkeletonLoader loading={loading} skeleton={<TrainingExerciseHistoryPageSkeleton />}>
            {
                exercise ? <ExerciseDetailsPageContainer>
                    <ExerciseDetailsHeader exercise={exercise} onExerciseRemove={async () => {}} showButtons={false} />
                    <ExerciseDetailsPageContent>
                        <ExerciseDetailsPageInformation>
                            <ExerciseDetailsMedia exercise={exercise}/>
                        </ExerciseDetailsPageInformation>
                        <VerticalDivider/>
                        <ExerciseDetailsPageInformation>
                            <Switcher title={'Historial'}
                                      secondaryTitle={'Instrucciones'}
                                      onChange={changeView}
                                      state={view}
                                      primary={'history'}
                                      secondary={'instructions'}
                            />
                            {
                                view === 'history' ? <TrainingExerciseHistoryDetails exercises={trainingExerciseHistory?.exercises}/> : <ExerciseInstructionsDetails exercise={exercise}/>
                            }
                        </ExerciseDetailsPageInformation>
                    </ExerciseDetailsPageContent>
                </ExerciseDetailsPageContainer> : <div></div>
            }
        </SkeletonLoader>
   )
};

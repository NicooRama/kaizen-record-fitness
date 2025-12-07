import {
    Description,
    Divider,
    FlexContainer,
    GridContainer,
    SkeletonLoader,
    SkeletonSquare,
    Switch,
    Text
} from '@consus/react-ui';
import {useCallback, useMemo, useState} from 'react';
import {useHistory, useParams} from "react-router-dom";
import styled from 'styled-components';
import {useTrainingExerciseHistory} from '../trainings/training.hooks';
import {ExerciseDetailsItemCard} from './components/ExerciseDetailsItemCard/ExerciseDetailsItemCard';
import {
    ExerciseIntructionsCard
} from './components/ExerciseDetailsPage/components/ExerciseIntructionsCard/ExerciseIntructionsCard';
import {
    ExerciseHistoryGraphic
} from './components/ExerciseDetailsPage/components/ExerciseHistoryGraphic/ExerciseHistoryWeightGraphic';
import {ExerciseDetailsHeader} from "./components/ExerciseDetailsPage/ExerciseDetailsHeader";
import {ExerciseDetailsPageContainer} from "./components/ExerciseDetailsPage/ExerciseDetailsPageContainer";
import {ExerciseDetailsPageSkeleton} from "./components/ExerciseDetailsPage/ExerciseDetailsPageSkeleton";
import {ExerciseMediaMultiCarousel} from './components/ExerciseMediaMultiCarousel/ExerciseMediaMultiCarousel';
import {ExerciseInformationItems} from './components/ExerciseInformationItems/ExerciseInformationItems';
import {useExercise, useExerciseHistoryData, useRemoveExercise} from "./exercise.hooks";
import {PerformedSet} from '../trainings/training.interface';
import {PerformedSetCard} from '../trainings/components/TracingTraining/PerformedSetCard';
import {PerformedSets} from '../trainings/components/TracingTraining/PerformedSets';

const DescriptionCard = styled(ExerciseDetailsItemCard)`
    font-size: ${({theme}) => theme.font.size.xs}px;
    height: 100%;
    box-sizing: border-box;
`;

const ExerciseGraphicItemCard = styled(ExerciseDetailsItemCard)`
    grid-column: 1 / -1;
`;

type HistoryMode = 'weight' | 'reps';

interface HistoryInfo {
    title: string;
    data: any[];
    maxTitle: string;
    axisTitle: string;
    highestSet: PerformedSet | undefined | null;
}

const emptyText = 'Sin especificar';
const noDataText = 'Sin datos';
const lastExercisesTitle = 'Ultimos 5 entrenamientos';


export const ExerciseDetailsPage = () => {
    const {id} = useParams<{ id: string }>();
    const [exercise, loading] = useExercise(id);
    const history = useHistory();
    const [removeExercise] = useRemoveExercise();
    const [trainingExerciseHistory, loadingExerciseHistory] = useTrainingExerciseHistory(id);
    const [historyMode, setHistoryMode] = useState<HistoryMode>('weight');
    const {
        historyWeights,
        historyReps,
        highestWeightSet,
        highestValueSet
    } = useExerciseHistoryData(trainingExerciseHistory);

    const handleHistoryModeChange = useCallback(() => {
        setHistoryMode(prev => prev === 'weight' ? 'reps' : 'weight');
    }, []);

    const handleRemoveExercise = useCallback(async () => {
        if (exercise?._id) {
            await removeExercise(exercise._id);
            history.push('/ejercicios');
        }
    }, [exercise, removeExercise, history]);

    const historyInfo = useMemo((): HistoryInfo => {
        const baseInfo = historyMode === 'weight'
            ? {
                title: 'Historial de carga',
                maxTitle: 'Repeticiones con mas carga',
                axisTitle: 'Peso (kg)',
            }
            : {
                title: 'Historial de repeticiones',
                maxTitle: 'Carga con mas repeticiones',
                axisTitle: 'Repeticiones',
            };

        return {
            ...baseInfo,
            data: historyMode === 'weight' ? historyWeights : historyReps,
            highestSet: historyMode === 'weight' ? highestWeightSet : highestValueSet,
        };
    }, [historyMode, historyWeights, historyReps, highestWeightSet, highestValueSet]);

    const lastExercises = useMemo(() =>
            trainingExerciseHistory?.exercises.slice(-5).reverse(),
        [trainingExerciseHistory]
    );

    const exerciseInstructions = useMemo(() => ({
        shouldDo: exercise?.howTo?.shouldDo || [],
        shouldNotDo: exercise?.howTo?.shouldNotDo || [],
        steps: exercise?.steps || [],
        observations: exercise?.observations || [],
    }), [exercise]);

    if (loading) return <ExerciseDetailsPageSkeleton/>;
    if (!exercise) return <></>;

    return (
        <ExerciseDetailsPageContainer>
            <ExerciseDetailsHeader
                exercise={exercise}
                onExerciseRemove={handleRemoveExercise}
                showButtons={true}
            />
            <ExerciseMediaMultiCarousel exercise={exercise}/>
            <GridContainer columns={2}>
                <ExerciseDetailsItemCard title='Información Principal'>
                    <ExerciseInformationItems exercise={exercise}/>
                </ExerciseDetailsItemCard>

                <DescriptionCard title='Description'>
                    {exercise.description ? (
                        <Description content={exercise.description}/>
                    ) : (
                        <Text color='fade'>{emptyText}</Text>
                    )}
                </DescriptionCard>

                <ExerciseIntructionsCard
                    title={'Pasos'}
                    showEmpty={exerciseInstructions.steps.length === 0}
                    items={exerciseInstructions.steps}
                />

                <ExerciseIntructionsCard
                    title={'Como hacer el ejercicio'}
                    showEmpty={exerciseInstructions.shouldDo.length === 0}
                    items={exerciseInstructions.shouldDo}
                />

                <ExerciseIntructionsCard
                    title={'Errores comunes'}
                    showEmpty={exerciseInstructions.shouldNotDo.length === 0}
                    items={exerciseInstructions.shouldNotDo}
                />

                <ExerciseIntructionsCard
                    title={'Observaciones'}
                    showEmpty={exerciseInstructions.observations.length === 0}
                    items={exerciseInstructions.observations}
                />

                <ExerciseGraphicItemCard title={
                    <FlexContainer align='center' justify='space-between'>
                        <Text size={'sm'} weight={'bold'}>{historyInfo.title}</Text>
                        <Switch
                            checked={historyMode === 'weight'}
                            onChange={handleHistoryModeChange}
                            checkedText='Carga'
                            width={140}
                            unCheckedText='Repeticiones'
                        />
                    </FlexContainer>
                }>
                    <GridContainer columns={'1fr 280px'}>
                        <SkeletonLoader loading={loadingExerciseHistory} skeleton={<SkeletonSquare height={400}/>}>
                            <ExerciseHistoryGraphic
                                historyData={historyInfo.data}
                                axisTitle={historyInfo.axisTitle}
                            />
                        </SkeletonLoader>

                        <FlexContainer direction='column'>
                            <FlexContainer gap='xs' direction='column'>
                                <Text size='sm'>{historyInfo.maxTitle}</Text>
                                {historyInfo.highestSet ? (
                                    <PerformedSetCard
                                        performedSet={historyInfo.highestSet}
                                        highlightWeight={historyMode === 'weight'}
                                        highlightValue={historyMode === 'reps'}
                                    />
                                ) : (
                                    <Text color='fade'>{noDataText}</Text>
                                )}
                            </FlexContainer>

                            <Text size='sm'>{lastExercisesTitle}</Text>
                            {lastExercises?.map((exercise, index) => (
                                <>
                                    <PerformedSets sets={exercise.performedSets} display='grid'/>
                                    {lastExercises.length - 1 !== index && <Divider/>}
                                </>
                            ))}
                            {!lastExercises?.length && <Text color='fade'>{noDataText}</Text>}
                        </FlexContainer>
                    </GridContainer>
                </ExerciseGraphicItemCard>
            </GridContainer>
        </ExerciseDetailsPageContainer>
    );
};

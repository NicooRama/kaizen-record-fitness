
import {
    Description,
    Divider,
    Text,
    VerticalDivider,
    Card
} from '@consus/react-ui';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useHistory, useParams } from "react-router-dom";
import styled from 'styled-components';
import { useQueryParamValue } from "../core/router.hooks";
import { queryParamsObjectToString } from "../core/router.utils";
import { Switcher } from "../shared/lib/@consus/react-ui/Switcher";
import { toName } from "../statics/static.utils";
import { ExerciseDataRow } from "./components/ExerciseDataRow";
import { ExerciseDetailsHeader } from "./components/ExerciseDetailsPage/ExerciseDetailsHeader";
import { ExerciseDetailsMedia } from "./components/ExerciseDetailsPage/ExerciseDetailsMedia";
import { ExerciseDetailsPageContainer } from "./components/ExerciseDetailsPage/ExerciseDetailsPageContainer";
import { ExerciseDetailsPageContent } from "./components/ExerciseDetailsPage/ExerciseDetailsPageContent";
import { ExerciseDetailsPageDescriptionRow } from './components/ExerciseDetailsPage/ExerciseDetailsPageDescriptionRow';
import { ExerciseDetailsPageInformation } from "./components/ExerciseDetailsPage/ExerciseDetailsPageInformation";
import { ExerciseDetailsPageSkeleton } from "./components/ExerciseDetailsPage/ExerciseDetailsPageSkeleton";
import { ExerciseInstructionsDetails } from "./components/ExerciseDetailsPage/ExerciseInstructionsDetails";
import { FlexContainer } from '@consus/react-ui';
import { MainTag } from "./components/MainTag";
import { SecondaryTag } from "./components/SecondaryTag";
import { useExercise, useRemoveExercise } from "./exercise.hooks";
import { ExerciseMediaMultiCarousel } from './components/ExerciseMediaMultiCarousel/ExerciseMediaMultiCarousel';
import { ExerciseDetailsItemCard } from './components/ExerciseDetailsItemCard/ExerciseDetailsItemCard';
import { GridContainer } from '@consus/react-ui';
import { ExerciseVideo } from './components/ExerciseForm/ExerciseVideo';
import { ExerciseInstructionsRow } from './components/ExerciseInstructionsRow';
import { SimpleList } from '../shared/lib/@consus/react-ui/SimpleList';
import { TextCircle } from '../shared/lib/@consus/react-ui/TextCircle';
import { ExerciseIntructionsCard } from './components/ExerciseDetailsPage/components/ExerciseIntructionsCard/ExerciseIntructionsCard';

const TagsContainer = styled.div`
  display: flex;
  align-items: baseline;
  gap: ${({ theme }: any) => theme.spacing.xs}px;
  flex-wrap: wrap;
`

const DescriptionCard = styled(ExerciseDetailsItemCard)`
    font-size: ${({ theme }) => theme.font.size.xs}px;
    height: 100%;
    box-sizing: border-box;
`


export const ExerciseDetailsPage = () => {
    const { id } = useParams<{ id: string }>();
    const [exercise, loading] = useExercise(id);
    const history = useHistory();
    const viewType = useQueryParamValue('viewType') as 'details' | 'instructions' | undefined;
    const [detailsView, setDetailsView] = useState('details');
    const [removeExercise] = useRemoveExercise();

    useEffect(() => {
        setDetailsView(viewType || 'details');
    }, [viewType])

    const changeDetailsView = (viewType: string) => {
        history.push({
            search: queryParamsObjectToString({ viewType })
        })
    };

    const handleRemoveExercise = useCallback(async () => {
        await removeExercise(exercise._id as string);
        await history.push('/ejercicios');
    }, [exercise]);

    const informationItems = useMemo(() => {
        if (!exercise) return [];
        return [
            {
                title: "Grupo",
                content: toName(exercise.group)
            },
            {
                title: 'Músculo principal',
                content: toName(exercise.mainMuscle)
            },
            {
                title: 'Músculos secundarios',
                content: exercise.secondaryMuscles.map(m => toName(m)).join(', ')
            },
            {
                title: 'Acción',
                content: toName(exercise.action)
            },
            {
                title: "Modalidad",
                content: exercise.modalities.map(m => toName(m)).join(', ')
            },
            {
                title: 'Equipamiento necesario',
                content: exercise.requiredEquipments.map(m => toName(m)).join(', ')
            }
        ]
    }, [exercise])

    if (loading) return <ExerciseDetailsPageSkeleton />
    if (!exercise) return <></>

    const shouldDo = exercise?.howTo?.shouldDo || [];
    const shouldNotDo = exercise?.howTo?.shouldNotDo || [];

    return (<ExerciseDetailsPageContainer>
        <ExerciseDetailsHeader exercise={exercise} onExerciseRemove={handleRemoveExercise} showButtons={true} />
        <ExerciseMediaMultiCarousel exercise={exercise} />
        <GridContainer columns={2}>
            <ExerciseDetailsItemCard title='Información Principal'>
                <GridContainer columns={2} gap='xs'>
                    {
                        informationItems.map(({ title, content }) => (
                            <>
                                <Text size='sm' weight='semiBold' key={title}>{title}</Text>
                                <Text size='sm' key={`${title}-content`} color={content ? 'solid' : 'fade'}>{content || 'Sin especificar'}</Text>
                            </>
                        ))
                    }
                </GridContainer>
            </ExerciseDetailsItemCard>
            <DescriptionCard title='Description'>
                <Description content={exercise.description} />
            </DescriptionCard>
            <ExerciseIntructionsCard title={'Pasos'}
                showEmpty={exercise.steps.length === 0}
                items={exercise.steps}
            />
            <ExerciseIntructionsCard title={'Como hacer el ejercicio'}
                showEmpty={shouldDo.length === 0}
                items={shouldDo}
            />
            <ExerciseIntructionsCard title={'Errores comunes'}
                showEmpty={shouldNotDo.length === 0}
                items={shouldNotDo}
            />
            <ExerciseIntructionsCard title={'Observaciones'}
                showEmpty={exercise.observations.length === 0}
                items={exercise.observations}
            />
        </GridContainer>
    </ExerciseDetailsPageContainer>)
};

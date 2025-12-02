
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

const TagsContainer = styled.div`
  display: flex;
  align-items: baseline;
  gap: ${({ theme }: any) => theme.spacing.xs}px;
  flex-wrap: wrap;
`

const DescriptionCard = styled(ExerciseDetailsItemCard)`
    font-size: ${({ theme }) => theme.font.size.xs}px;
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

    const InformationDetails = () => (
        <>
            {
                exercise?.description && <>
                    <ExerciseDetailsPageDescriptionRow>
                        <Text size={'sm'} weight={'bold'}>Descripción </Text>
                        <Description content={exercise.description} />
                    </ExerciseDetailsPageDescriptionRow>
                    <Divider />
                </>
            }
            <ExerciseDataRow title={'Pertenece al grupo de '} showEmpty={!exercise.group}>
                <MainTag render={'name'}>{toName(exercise.group)}</MainTag>
            </ExerciseDataRow>
            <Divider />
            <ExerciseDataRow title={'Trabaja principalmente '} showEmpty={!exercise.mainMuscle}>
                <MainTag render={'name'}>{toName(exercise.mainMuscle)}</MainTag>
            </ExerciseDataRow>
            <Divider />
            <ExerciseDataRow title={'Trabaja secundariamente '} showEmpty={exercise.secondaryMuscles.length === 0}>
                <TagsContainer>
                    {
                        exercise.secondaryMuscles.map((muscle) => <SecondaryTag
                            key={muscle._id}>{toName(muscle)}</SecondaryTag>)
                    }
                </TagsContainer>
            </ExerciseDataRow>
            <Divider />
            <ExerciseDataRow title={'¿Que acción realiza? '} showEmpty={!exercise.action}>
                <MainTag render={'name'}>{toName(exercise.action)}</MainTag>
            </ExerciseDataRow>
            <Divider />
            <ExerciseDataRow title={'¿Donde puedo hacer este ejercicio?'} showEmpty={exercise.modalities.length === 0}>
                <TagsContainer>
                    {
                        exercise.modalities.map((modality) => <SecondaryTag
                            key={modality._id}>{toName(modality)}</SecondaryTag>)
                    }
                </TagsContainer>
            </ExerciseDataRow>
            <Divider />
            <ExerciseDataRow title={'¿Que necesito?'} showEmpty={exercise.requiredEquipments.length === 0}>
                <TagsContainer>
                    {
                        exercise.requiredEquipments.map((requiredEquipment) => <SecondaryTag
                            key={requiredEquipment._id}>{toName(requiredEquipment)}</SecondaryTag>)
                    }
                </TagsContainer>
            </ExerciseDataRow>
        </>
    )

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

    return (<ExerciseDetailsPageContainer>
        <ExerciseDetailsHeader exercise={exercise} onExerciseRemove={handleRemoveExercise} showButtons={true} />
        <FlexContainer direction='row'>
{
    exercise.videos.map((v, index) => <ExerciseVideo key={`video-${index}`} video={v.url as string}/>)
}
        </FlexContainer>
        <FlexContainer direction='column'>
            {/* <ExerciseDetailsMedia exercise={exercise} /> */}
            <ExerciseMediaMultiCarousel exercise={exercise} />
            <DescriptionCard title='Description'>
                <Description content={exercise.description} />
            </DescriptionCard>
        </FlexContainer>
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
        {/* <ExerciseDetailsPageContent>
            <ExerciseDetailsPageInformation>
                <ExerciseDetailsMedia exercise={exercise}/>
            </ExerciseDetailsPageInformation>
            <VerticalDivider/>
            <ExerciseDetailsPageInformation>
                <Switcher title={'Információn'}
                                secondaryTitle={'Instrucciones'}
                                onChange={changeDetailsView}
                                state={detailsView}
                                primary={'details'}
                                secondary={'instructions'}
                />
                {
                    detailsView === 'details' ? <InformationDetails/> : <ExerciseInstructionsDetails exercise={exercise}/>
                }
            </ExerciseDetailsPageInformation>
        </ExerciseDetailsPageContent> */}
        <ExerciseInstructionsDetails exercise={exercise}/>
    </ExerciseDetailsPageContainer>)
};

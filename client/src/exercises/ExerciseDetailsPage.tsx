/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {useExercise, useRemoveExercise} from "./exercise.hooks";
import {Link, useHistory, useParams} from "react-router-dom";
import {
    ConfirmationPopoverButton,
    Description,
    Divider,
    EditButton,
    Text,
    TrashButton,
    VerticalDivider
} from '@consus/react-ui-v2';
import {ExerciseMedia} from "./components/ExerciseMedia";
import {toName} from "../statics/static.utils";
import {MainTag} from "./components/MainTag";
import {SecondaryTag} from "./components/SecondaryTag";
import {Switcher} from "../shared/lib/@consus/react-ui-v2/Switcher";
import {useCallback, useEffect, useState} from 'react';
import {SimpleList} from "../shared/lib/@consus/react-ui-v2/SimpleList";
import {useQueryParamValue} from "../core/router.hooks";
import {queryParamsObjectToString} from "../core/router.utils";
import {ExerciseInstructionsRow} from "./components/ExerciseInstructionsRow";
import {ExerciseDataRow} from "./components/ExerciseDataRow";
import {ExerciseDetailsPageContainer} from "./components/ExerciseDetailsPage/ExerciseDetailsPageContainer";
import {ExerciseDetailsPageContent} from "./components/ExerciseDetailsPage/ExerciseDetailsPageContent";
import {ExerciseDetailsPageInformation} from "./components/ExerciseDetailsPage/ExerciseDetailsPageInformation";
import {ExerciseDetailsPageHeaderContainer} from './components/ExerciseDetailsPage/ExerciseDetailsPageHeaderContainer';
import {ExerciseDetailsPageSkeleton} from "./components/ExerciseDetailsPage/ExerciseDetailsPageSkeleton";
import {ExerciseDetailsPageDescriptionRow} from './components/ExerciseDetailsPage/ExerciseDetailsPageDescriptionRow';
import {ExerciseDetailsHeader} from "./components/ExerciseDetailsPage/ExerciseDetailsHeader";
import {ExerciseInstructionsDetails} from "./components/ExerciseDetailsPage/ExerciseInstructionsDetails";
import {ExerciseDetailsMedia} from "./components/ExerciseDetailsPage/ExerciseDetailsMedia";

const TagsContainer = styled.div`
  display: flex;
  align-items: baseline;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-wrap: wrap;
`

export const ExerciseDetailsPage = () => {
    const {id} = useParams<{ id: string }>();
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
            search: queryParamsObjectToString({viewType})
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
                        <Description content={exercise.description}/>
                    </ExerciseDetailsPageDescriptionRow>
                    <Divider/>
                </>
            }
            <ExerciseDataRow title={'Pertenece al grupo de '} showEmpty={!exercise.group}>
                <MainTag render={'name'}>{toName(exercise.group)}</MainTag>
            </ExerciseDataRow>
            <Divider/>
            <ExerciseDataRow title={'Trabaja principalmente '} showEmpty={!exercise.mainMuscle}>
                <MainTag render={'name'}>{toName(exercise.mainMuscle)}</MainTag>
            </ExerciseDataRow>
            <Divider/>
            <ExerciseDataRow title={'Trabaja secundariamente '} showEmpty={exercise.secondaryMuscles.length === 0}>
                <TagsContainer>
                    {
                        exercise.secondaryMuscles.map((muscle) => <SecondaryTag
                            key={muscle._id}>{toName(muscle)}</SecondaryTag>)
                    }
                </TagsContainer>
            </ExerciseDataRow>
            <Divider/>
            <ExerciseDataRow title={'¿Que acción realiza? '} showEmpty={!exercise.action}>
                <MainTag render={'name'}>{toName(exercise.action)}</MainTag>
            </ExerciseDataRow>
            <Divider/>
            <ExerciseDataRow title={'¿Donde puedo hacer este ejercicio?'} showEmpty={exercise.modalities.length === 0}>
                <TagsContainer>
                    {
                        exercise.modalities.map((modality) => <SecondaryTag
                            key={modality._id}>{toName(modality)}</SecondaryTag>)
                    }
                </TagsContainer>
            </ExerciseDataRow>
            <Divider/>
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

    if (loading) return <ExerciseDetailsPageSkeleton/>
    if (!exercise) return <></>

    return (<ExerciseDetailsPageContainer>
        <ExerciseDetailsHeader exercise={exercise} onExerciseRemove={handleRemoveExercise} showButtons={true} />
        <ExerciseDetailsPageContent>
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
        </ExerciseDetailsPageContent>
    </ExerciseDetailsPageContainer>)
};

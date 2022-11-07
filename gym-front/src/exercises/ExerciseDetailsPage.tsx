/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {useExercise, useRemoveExercise} from "./exercise.hooks";
import {Link, useHistory, useParams} from "react-router-dom";
import {
    Card, ConfirmationPopoverButton,
    Container,
    Description,
    Divider,
    EditButton,
    mobileMediaQuery,
    Text,
    TrashButton,
    VerticalDivider
} from '@consus/react-ui-v2';
import {ExerciseMedia} from "./components/ExerciseMedia";
import {DetailsSection} from "../shared/lib/@consus/react-ui-v2/DetailsSection";
import {toName} from "../statics/static.utils";
import {StrUtils} from '../shared/lib/@consus/js-utils/StrUtils';
import {MainMuscleTag} from "./components/MainMuscleTag";
import {ExerciseSecondaryTag} from "./components/ExerciseSecondaryTag";
import {Switcher} from "../shared/lib/@consus/react-ui-v2/Switcher";
import {useCallback, useEffect, useState} from 'react';
import {SimpleList} from "../shared/lib/@consus/react-ui-v2/SimpleList";
import {useQueryParamValue} from "../core/router.hooks";
import {queryParamsObjectToString} from "../core/router.utils";
import {useRemoveStaticType} from "../statics/static.hooks";

const StyledContainer = styled(Container)`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.md}px;
  flex-direction: column;
`

const Content = styled.div`
  display: grid;
  grid-template-columns: minmax(350px, 1fr) auto 1fr;
  gap: ${({theme}: any) => theme.spacing.md}px;

  ${mobileMediaQuery} {
    grid-template-columns: 1fr;
  }
`

const StyledExerciseMedia = styled(ExerciseMedia)`
  .slide {
    display: flex;
    place-items: center;
    place-content: center;
  }
`

const Information = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({theme}: any) => theme.spacing.xs}px;
  height: fit-content;
`

const DataRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: ${({theme}: any) => theme.spacing.xs}px;

  ${mobileMediaQuery} {
    flex-direction: column;
  }

  p {
    flex-shrink: 0;
  }
`

const DescriptionRow = styled(DataRow)`
  flex-direction: column;

  & > div > p {
    margin: 0;
  }
`

const InstructionsRow = styled(Card)`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

const TagsContainer = styled.div`
  display: flex;
  align-items: baseline;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-wrap: wrap;
`

const Header = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.sm}px;
  align-items: baseline;

  & > div {
    display: flex;
    gap: ${({theme}: any) => theme.spacing.xs}px;
    margin-left: auto;
  }
`

const StyledSwitcher = styled(Switcher)`
  margin-bottom: ${({theme}: any) => theme.spacing.xxs}px;
`

interface Props {
}


export const ExerciseDetailsPage = ({}: Props) => {
    const {id} = useParams<{ id: string }>();
    const [exercise, isLoading] = useExercise(id);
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
            <DataRow>
                <Text size={'sm'}>Pertenece al grupo de </Text>
                <MainMuscleTag render={'name'}>{toName(exercise.group)}</MainMuscleTag>
            </DataRow>
            <Divider/>
            <DataRow>
                <Text size={'sm'}>Trabaja principalmente </Text>
                <MainMuscleTag render={'name'}>{toName(exercise.mainMuscle)}</MainMuscleTag>
            </DataRow>
            <Divider/>
            <DataRow>
                <Text size={'sm'}>Trabaja secundariamente </Text>
                <TagsContainer>
                    {
                        exercise.secondaryMuscles.map((muscle) => <ExerciseSecondaryTag
                            key={muscle._id}>{toName(muscle)}</ExerciseSecondaryTag>)
                    }
                </TagsContainer>
            </DataRow>
            <Divider/>
            <DataRow>
                <Text size={'sm'}>¿Donde puedo hacer este ejercicio?</Text>
                <TagsContainer>
                    {
                        exercise.modalities.map((modality) => <ExerciseSecondaryTag
                            key={modality._id}>{toName(modality)}</ExerciseSecondaryTag>)
                    }
                </TagsContainer>
            </DataRow>
            <Divider/>
            <DataRow>
                <Text size={'sm'}>¿Que necesito?</Text>
                <TagsContainer>
                    {
                        exercise.requiredEquipments.map((requiredEquipment) => <ExerciseSecondaryTag
                            key={requiredEquipment._id}>{toName(requiredEquipment)}</ExerciseSecondaryTag>)
                    }
                </TagsContainer>
            </DataRow>
        </>
    )

    const InstructionDetails = () => (
        <>
            <InstructionsRow>
                <Text size={'sm'} weight={'semiBold'}>Pasos</Text>
                <SimpleList items={exercise.steps}/>
            </InstructionsRow>
            <InstructionsRow>
                <Text size={'sm'} weight={'semiBold'}>Observaciones</Text>
                <SimpleList items={exercise.observations} type={'unordered'}/>
            </InstructionsRow>
            <InstructionsRow>
                <Text size={'sm'} weight={'semiBold'}>Como hacer el ejercicio</Text>
                <SimpleList items={exercise.howTo.shouldDo} type={'unordered'}/>
            </InstructionsRow>
            <InstructionsRow>
                <Text size={'sm'} weight={'semiBold'}>Error comunes</Text>
                <SimpleList items={exercise.howTo.shouldNotDo} type={'unordered'}/>
            </InstructionsRow>
        </>
    )

    return (<StyledContainer>
        {
            exercise && <>
                <Header>
                    <Text size={'lg'} weight={'semiBold'}>{exercise.name}</Text>
                    <div>

                        <ConfirmationPopoverButton message={'¿Estas seguro que queres eliminar el ejercicio?'}
                                                   onAccept={handleRemoveExercise}>
                            {
                                ({onClick}) => <TrashButton circle onClick={onClick} />
                            }
                        </ConfirmationPopoverButton>
                        <Link to={`/ejercicios/${id}/editar`}>
                            <EditButton circle onClick={() => {}}
                                        variant={'secondary'}/>
                        </Link>
                    </div>
                </Header>
                <Content>
                    <Information>
                        <StyledExerciseMedia exercise={exercise}/>
                        <Divider/>
                        <DescriptionRow>
                            <Text size={'sm'} weight={'bold'}>Descripción </Text>
                            <Description content={exercise.description}/>
                        </DescriptionRow>
                    </Information>
                    <VerticalDivider/>
                    <Information>
                        <StyledSwitcher title={'Információn'}
                                        secondaryTitle={'Instrucciones'}
                                        onChange={changeDetailsView}
                                        state={detailsView}
                                        primary={'details'}
                                        secondary={'instructions'}
                        />
                        {
                            detailsView === 'details' ? <InformationDetails/> : <InstructionDetails/>
                        }
                    </Information>
                </Content>
            </>
        }
    </StyledContainer>)
};

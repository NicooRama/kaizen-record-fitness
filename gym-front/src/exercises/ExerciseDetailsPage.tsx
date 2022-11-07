/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {useExercise} from "./exercise.hooks";
import {useHistory, useParams} from "react-router-dom";
import {Container, Description, Divider, EditButton, mobileMediaQuery, Text, TrashButton} from '@consus/react-ui-v2';
import {ExerciseMedia} from "./components/ExerciseMedia";
import {DetailsSection} from "../shared/lib/@consus/react-ui-v2/DetailsSection";
import {toName} from "../statics/static.utils";
import {StrUtils} from '../shared/lib/@consus/js-utils/StrUtils';
import {MainMuscleTag} from "./components/MainMuscleTag";
import {ExerciseSecondaryTag} from "./components/ExerciseSecondaryTag";

const StyledContainer = styled(Container)`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.md}px;
  flex-direction: column;
`

const Content = styled.div`
  display: grid;
  grid-template-columns: minmax(350px, 0.5fr) auto;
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

const InlineDescription = styled.div`
  display: block;

  * {
    display: inline-block;

    & + * {
      margin-left: ${({theme}: any) => theme.spacing.xxs}px;
    }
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

interface Props {
}


export const ExerciseDetailsPage = ({}: Props) => {
    const {id} = useParams<{ id: string }>();
    const [exercise, isLoading] = useExercise(id);
    const history = useHistory();

    return (<StyledContainer>
        {
            exercise && <>
                <Header>
                    <Text size={'lg'} weight={'semiBold'}>{exercise.name}</Text>
                    <div>
                        <TrashButton circle onClick={() => {
                        }} variant={'secondary'}/>
                        <EditButton circle onClick={() => history.push(`/ejercicios/${id}/editar`)} variant={'secondary'}/>
                    </div>
                </Header>
                <Content>
                    {/** divider vertical **/}
                    <div>
                        <StyledExerciseMedia exercise={exercise}/>
                    </div>
                    <Information>
                        <DescriptionRow>
                            <Text size={'sm'} weight={'bold'}>Descripción </Text>
                            <Description content={exercise.description} />
                        </DescriptionRow>
                        <Divider/>
                        <DataRow>
                            <Text size={'sm'}>Pertenece al grupo de  </Text>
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
                        <div>
                            <div>Observaciones</div>
                            {
                                exercise.observations.join(',')
                            }
                        </div>
                        <div>
                            <div>Que hacer</div>
                            {
                                exercise.howTo.shouldDo.join(',')
                            }
                        </div>
                        <div>
                            <div>Errores comunes</div>
                            {
                                exercise.howTo.shouldNotDo.join(',')
                            }
                        </div>
                        <div>
                            <div>Pasos</div>
                            {
                                exercise.steps?.join(',')
                            }
                        </div>
                    </Information>
                </Content>
            </>
        }
    </StyledContainer>)
};

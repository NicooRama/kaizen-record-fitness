/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {Link, useHistory, useParams} from "react-router-dom";
import {useSelectedRoutine} from "./routine.hooks";
import {Card, Container, Description, Divider, EditButton, mobileMediaQuery, Text, VerticalDivider} from "@consus/react-ui-v2";
import {MainTag} from "../exercises/components/MainTag";
import {SecondaryTag} from "../exercises/components/SecondaryTag";
import {ExerciseGroupType, renderExerciseGroupType, renderType} from "./routine.utils";
import { RoutineDay } from './routine.interface';
import {DayHeader} from "./components/details/DayHeader";
import { byName } from '@consus/js-utils';
import {toName} from "../statics/static.utils";
import {PrincipalDivider} from "./components/details/PrincipalDivider";
import {Sets} from "./components/Sets";
import {ExerciseMedia} from "../exercises/components/ExerciseMedia";

const Tags = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-wrap: wrap;

  button {
    padding: ${({theme}: any) => theme.spacing.xxs}px;
  }
`

const Header = styled.div`
  display: flex;
  grid-template-columns: 1fr auto;
  grid-gap: ${({theme}: any) => theme.spacing.sm}px;
  align-items: center;
  
  & > div {
    display: flex;
    gap: ${({theme}: any) => theme.spacing.sm}px;
    flex-direction: column;
  }
  
  & > a {
    margin-left: auto;
    height: fit-content;
  }
`

const Content = styled.div`
    display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({theme}: any) => theme.spacing.sm}px;
`

const DaysContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.sm}px;
  flex-direction: column;
`

const DayContainer = styled(Card)`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

const ExerciseGroupsContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: row;
  flex-wrap: wrap;
`

const ExerciseGroupContainer = styled.div<{ type: ExerciseGroupType }>`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.sm}px;
  flex-direction: row;
  padding: ${({theme}: any) => theme.spacing.sm}px;
  border: ${({theme}: any) => theme.border};
  border-radius: ${({theme}: any) => theme.borderRadius}px;
  position: relative;
  width: fit-content;
  
  ${mobileMediaQuery} {
      width: fill-available;
    flex-direction: column;
  }
`

const BorderTitle = styled(Text)`
  position: absolute;
  background-color: white;
  top: -6px;
`


const maxImageHeight = '350px';

const ExerciseContent = styled.div`
  display: grid;
  grid-template-rows: ${maxImageHeight} auto 1fr;
  grid-gap: ${({theme}: any) => theme.spacing.sm}px;

  iframe{
    max-height: ${maxImageHeight};
  }
  
  img {
    min-height: auto;
    width: auto !important;
    max-height: ${maxImageHeight};
    min-width: auto;
  }
  
  .exercise-image {
    min-height: auto;
    width: auto;
    max-height: ${maxImageHeight};
    min-width: auto;
  }

  .exercise-media {
    .exercise-image {
      img {
        max-height: ${maxImageHeight};
        width: auto;
        height: auto;
        max-width: 100%;
        min-width: auto;
      }
    }
  }

  ${mobileMediaQuery} {
    grid-template-columns: 1fr;
  }
`

export const ExerciseGroupDivider = styled(VerticalDivider)`
  margin-top: -${({theme}: any) => theme.spacing.sm}px;
  margin-bottom: -${({theme}: any) => theme.spacing.sm}px;
  
    ${mobileMediaQuery} {
      width: calc(100% + ${({theme}: any) => theme.spacing.sm*2}px);
      border-bottom: ${({theme}: any) => theme.border};
      margin-top: 0;
      margin-bottom: 0;
      margin-left: -${({theme}: any) => theme.spacing.sm}px;
      margin-right: -${({theme}: any) => theme.spacing.sm}px;
    }
`

export const ExerciseContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
  width: 300px;
  
  ${mobileMediaQuery} {
      width: fill-available;
  }
  
  a {
    text-decoration: none;
  }
`

const RequiredEquipments = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  align-items: baseline;
`


interface Props {
}

export const RoutineDetailsPage = ({}: Props) => {
    const {id} = useParams<{ id: string }>();
    const [routine] = useSelectedRoutine(id);

    if (!routine) return <div></div>;

    return (<Container>
        <Content>
            <Header>
                <div>
                    <Text size={'sm'} weight={'semiBold'}>{routine.name}</Text>
                    <Tags>
                        <MainTag>
                            {routine.goal}
                        </MainTag>
                        <SecondaryTag>
                            {renderType(routine.type)}
                        </SecondaryTag>
                    </Tags>
                </div>
                <Link to={`/rutinas/${routine._id}/editar`}>
                    <EditButton onClick={() => {}} circle variant={'secondary'}/>
                </Link>
            </Header>
            <Divider />
            {
                routine.description && <Card>
                    <Description content={routine.description}/>
                </Card>
            }
            <DaysContainer>
                {
                    routine.days.map((day: RoutineDay, index: number) => <DayContainer key={`days${index}`}>
                        <DayHeader day={day} index={index}/>
                        <PrincipalDivider/>
                        {
                            day.requiredEquipments?.length > 0 && <RequiredEquipments>
                                <Text size={'xs'}>Vas a necesitar:</Text>
                                <Tags>
                                    {
                                        day.requiredEquipments.sort((a, b) => a.name.localeCompare(b.name))
                                            .map((requiredEquipment, requiredIndex) => <SecondaryTag key={`day${index}equipment${requiredIndex}`}>{toName(requiredEquipment)}</SecondaryTag>)
                                    }
                                </Tags>
                            </RequiredEquipments>
                        }
                        {day.description && <Text size={'sm'}>{day.description}</Text>}
                        {
                            day.rest?.time && <Text size={'sm'}>
                                Descansa {day.rest.time} segundos {day.rest.description?.toLowerCase()}
                            </Text>
                        }
                        <Divider />
                        <ExerciseGroupsContainer>
                            {
                                day.exerciseGroups.map((exerciseGroup) => (
                                    <ExerciseGroupContainer type={exerciseGroup.type as ExerciseGroupType}>
                                        <BorderTitle
                                            size={'xxs'}>{renderExerciseGroupType(exerciseGroup.type)}</BorderTitle>
                                        {exerciseGroup.exercises.map((routineExercise, routineExerciseIndex) => (
                                            <>
                                                <ExerciseContainer>
                                                    <Link to={`/ejercicios/${routineExercise.base._id}`}>
                                                        <Text size={'sm'} weight={'semiBold'}> {routineExercise.base.name} </Text>
                                                    </Link>
                                                    <ExerciseContent>
                                                        <ExerciseMedia exercise={routineExercise.base} />
                                                        <Divider />
                                                        <div>
                                                            <Sets sets={routineExercise.sets} size={'sm'}/>
                                                            <Text size={'xs'}>
                                                                {routineExercise.description}
                                                            </Text>
                                                        </div>
                                                    </ExerciseContent>
                                                </ExerciseContainer>
                                                {
                                                    routineExerciseIndex !== exerciseGroup.exercises.length - 1 && <ExerciseGroupDivider />
                                                }
                                            </>
                                        ))}
                                    </ExerciseGroupContainer>
                                ))
                            }
                        </ExerciseGroupsContainer>
                    </DayContainer>)
                }
            </DaysContainer>
        </Content>
    </Container>)
};

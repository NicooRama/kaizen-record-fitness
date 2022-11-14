/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import * as Yup from "yup";
import {Exercise, Image} from '../../../exercises/exercise.interface';
import {ExercisesSwimlane} from "../../../exercises/components/ExercisesSwimlane";
import {Static} from "../../../statics/static.interfaces";
import {
    Card,
    Collapse,
    IconButton,
    Text,
    InteractiveRemoveButton,
    mobileMediaQuery,
    useToggle,
    DroppablePanel
} from '@consus/react-ui-v2';
import {ExerciseFiltersModal} from "../../../exercises/components/ExerciseFiltersModal";
import {faFilter} from '@fortawesome/free-solid-svg-icons';
import {FieldArray} from "formik";
import {FormInputFileOrUrl} from "../../../shared/lib/@consus/react-forms-v2/FormInputFileOrUrl";
import {NewItemButtonCard} from "../../../shared/lib/@consus/react-ui-v2/NewItemButtonCard";
import {ExerciseGroup, RoutineDay} from "../../routine.interface";
import {createDay, createRoutineExercise} from '../routine.utils';
import {FormCheckOptionSelector, FormInput, FormRadioGroup} from '@consus/react-forms-v2';
import {useStatics} from "../../../statics/static.hooks";
import {ExerciseSet} from "../../../../../gym-api/src/routine/routine.interface";
import {NormalExerciseGroupForm} from "./NormalExerciseGroupForm";
import {SuperSerieExerciseGroupForm} from "./SuperSerieExerciseGroupForm";
import {NewExerciseButton} from "./NewExerciseButton";

const Container = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.sm}px;
  flex-direction: column;

  & > button {
    display: flex;
    width: fit-content;
    margin-left: auto;

    ${mobileMediaQuery} {
      &.with-children {
        width: fit-content;
      }
    }
  }
`

const DaysContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({theme}: any) => theme.spacing.sm}px;

  ${mobileMediaQuery} {
    grid-template-columns: 1fr;
  }
`

const DayCard = styled(Card)`
  //height: fill-available;
`

const DayContainer = styled.div`
  padding-top: ${({theme}: any) => theme.spacing.sm}px;;
  display: flex;
  flex-direction: column;
  gap: ${({theme}: any) => theme.spacing.xs}px;
`

const DayTitle = styled.div`
`

const Rest = styled.div`
  p {
    margin-bottom: ${({theme}: any) => theme.spacing.xxs}px;
  }

  & > div {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
    gap: ${({theme}: any) => theme.spacing.xs}px;
  }
`

interface Props {
    exercises: Exercise[];
    modalities: Static[];
    groups: Static[];
    muscles: Static[];
    secondaryMuscles: Static[];
    actions: Static[];
    equipments: Static[];
}

const ActionPanels = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({theme}: any) => theme.spacing.xs}px;
`

export const daysValidationSchema = Yup.object().shape({})

const serieType = {
    options: ['conventional', 'rounds'],
    render: (type: string) => {
        return type === 'conventional' ? 'Convencional' : 'Rondas';
    }
}

//TODO: required equipment se calcula automaticamente segun los ejercicios

export const RoutineDaysForm = ({
                                    exercises,
                                }: Props) => {
    const [modalOpen, {toggle, turnOff}]: any = useToggle(false);

    const onAddExerciseDrop = (pushExerciseGroup: any) => {
        return (event: any, id: string) => {
            const exerciseGroup = {
                type: 'normal',
                exercises: [createRoutineExercise(exercises.find((exercise => exercise._id === id)) as Exercise)],
                rest: '',
            };
            pushExerciseGroup(exerciseGroup);
        }
    }

    const onAddSuperserieDrop = (pushExerciseGroup: any) => {
        return (event: any, id: string) => {
            const exerciseGroup = {
                type: 'superserie',
                exercises: [createRoutineExercise(exercises.find((exercise => exercise._id === id)) as Exercise)],
                rest: '',
            };
            pushExerciseGroup(exerciseGroup);
        }
    }

    return (<Container>
        <ExerciseFiltersModal isOpen={modalOpen} onClose={turnOff}/>
        <IconButton icon={faFilter} onClick={toggle} variant={'secondary'}>Filtrar</IconButton>
        <ExercisesSwimlane exercises={exercises}/>
        <FieldArray name={'days'}>
            {
                ({form, push: pushDay, remove: removeDay}) => (
                    <DaysContainer>
                        {
                            form.values.days.map((day: RoutineDay, dayIndex: number) => (
                                <DayCard>
                                    <InteractiveRemoveButton onClick={() => removeDay(dayIndex)} onCorner/>
                                    <Collapse title={() => <DayTitle>
                                        <Text size={'xs'} weight={'semiBold'}>Día {dayIndex + 1}</Text>
                                    </DayTitle>} initialOpen={true}>
                                        <DayContainer>
                                            <FieldArray name={`days.${dayIndex}.exerciseGroups`}>
                                                {
                                                    ({push: pushExerciseGroup, remove: removeExerciseGroup}) => (
                                                        <>
                                                            <ActionPanels>
                                                                <DroppablePanel
                                                                    onDrop={onAddExerciseDrop(pushExerciseGroup)}>
                                                                    <NewExerciseButton
                                                                        title={'Arrastra para agregar un ejercicio'}/>
                                                                </DroppablePanel>
                                                                <DroppablePanel
                                                                    onDrop={onAddSuperserieDrop(pushExerciseGroup)}>
                                                                    <NewExerciseButton
                                                                        title={'Arrastra para crear una super serie'}/>
                                                                </DroppablePanel>
                                                            </ActionPanels>
                                                            {
                                                                form.values.days[dayIndex].exerciseGroups.map((exerciseGroup: ExerciseGroup, exerciseGroupIndex: number) => (
                                                                    exerciseGroup.type === 'normal' ?
                                                                        <NormalExerciseGroupForm
                                                                            onRemove={() => removeExerciseGroup(exerciseGroupIndex)}
                                                                            exerciseGroup={exerciseGroup}
                                                                            dayIndex={dayIndex}
                                                                            exerciseGroupIndex={exerciseGroupIndex}/> :
                                                                        <SuperSerieExerciseGroupForm
                                                                            exercises={exercises}
                                                                            onRemove={() => removeExerciseGroup(exerciseGroupIndex)}
                                                                            exerciseGroup={exerciseGroup}
                                                                            dayIndex={dayIndex}
                                                                            exerciseGroupIndex={exerciseGroupIndex}/>
                                                                ))
                                                            }
                                                        </>
                                                    )
                                                }
                                            </FieldArray>
                                            <FormInput name={`days.${dayIndex}.description`} placeholder={'Descripción'}
                                                       fast/>
                                            <Rest>
                                                <Text size={'sm'}>Descanso</Text>
                                                <div>
                                                    <FormInput name={`days.${dayIndex}.rest.time`}
                                                               placeholder={'En segundos'} type={'tel'} fast/>
                                                    <FormInput name={`days.${dayIndex}.rest.description`}
                                                               placeholder={'Descripción'} type={'text'} fast/>
                                                </div>
                                            </Rest>
                                            <FormRadioGroup label={'Tipo de serie'} name={`days.${dayIndex}.serieType`}
                                                            options={serieType.options} render={serieType.render} fast/>
                                        </DayContainer>
                                    </Collapse>
                                </DayCard>
                            ))
                        }
                        <NewItemButtonCard onClick={() => pushDay(createDay())} title={'Agregar día'}/>
                    </DaysContainer>
                )
            }
        </FieldArray>
    </Container>)
};

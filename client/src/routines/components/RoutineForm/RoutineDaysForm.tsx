/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import * as Yup from "yup";
import {Exercise} from '../../../exercises/exercise.interface';
import {ExercisesSwimlane} from "../../../exercises/components/ExercisesSwimlane";
import {Static} from "../../../statics/static.interfaces";
import {
    Card,
    Collapse,
    IconButton,
    InteractiveRemoveButton,
    mobileMediaQuery,
    Text,
    useToggle
} from '@consus/react-ui-v2';
import {ExerciseFiltersModal} from "../../../exercises/components/ExerciseFiltersModal";
import {faFilter} from '@fortawesome/free-solid-svg-icons';
import {FieldArray} from "formik";
import {NewItemButtonCard} from "../../../shared/lib/@consus/react-ui-v2/NewItemButtonCard";
import {RoutineDay} from "../../routine.interface";
import {createDay, createRoutineExercise} from '../routine.utils';
import {FormInput, FormRadioGroup} from '@consus/react-forms-v2';
import {ConventionalExercisesForm} from "./ConventionalExercisesForm";
import {RoundExercisesForm} from "./RoundExercisesForm";
import {renderSerieType} from "../../routine.utils";
import {StandarValidations} from "../../../shared/lib/@consus/react-forms-v2/StandarValidations";
import {ExerciseFilterName} from "../../../exercises/components/ExerciseFilters/ExerciseFilterName";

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

const FiltersContainer = styled.div`
  display: flex;
  grid-gap: ${({theme}: any) => theme.spacing.sm}px;
  input {
    width: fill-available;
  }
  button {
    width: fit-content;
    flex-wrap: nowrap;
    ${mobileMediaQuery} {
      &.with-children{
        width: fit-content;  
      }
    }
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

const SerieTypeContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  align-items: end;
  flex-wrap: wrap;

  ${mobileMediaQuery} {
    & > * {
      flex-grow: 1;
    }
  }
`

export const daysValidationSchema = Yup.object().shape({
    days: Yup.array().of(Yup.object().shape({
        description: Yup.string().max(5000, 'La descripción debe tener un maximo de 5000 caractéres'),
        exerciseGroups: Yup.array().of(Yup.object().shape({
            type: Yup.string().required('Seleccione un tipo de grupo'),
            exercises: Yup.array().of(Yup.object().shape({
                sets: Yup.array().of(Yup.object().shape({
                    quantity: Yup.string().max(10).required('Debe ingresar una cantidad'),
                    type: Yup.string().required('Debe seleccionar un tipo de set'),
                })),
                description: Yup.string().max(1000, 'La descripción debe tener un maximo de 1000 caractéres'),
            })),
            rest: StandarValidations.numberWithEmpty(),
        })),
        rest: Yup.object().shape({
            time: StandarValidations.numberWithEmpty(),
            description: Yup.string().max(1000, 'La descripción debe tener un maximo de 1000 caractéres'),
        }),
        serieType: Yup.string().required('Seleccione un tipo de serie'),
        //TODO
        roundsQuantity: Yup.number(),
    }))
})

const serieType = {
    options: ['conventional', 'rounds'],
    render: renderSerieType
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
                rest: null,
            };
            pushExerciseGroup(exerciseGroup);
        }
    }

    const onAddSuperSerieDrop = (pushExerciseGroup: any) => {
        return (event: any, id: string) => {
            const exerciseGroup = {
                type: 'superset',
                exercises: [createRoutineExercise(exercises.find((exercise => exercise._id === id)) as Exercise)],
                rest: null,
            };
            pushExerciseGroup(exerciseGroup);
        }
    }

    const onAddRoundExerciseDrop = (pushExerciseGroup: any) => {
        return (event: any, id: string) => {
            const exerciseGroup = {
                type: 'superset',
                exercises: [createRoutineExercise(exercises.find((exercise => exercise._id === id)) as Exercise, 1)],
                rest: null,
            };
            pushExerciseGroup(exerciseGroup);
        }
    }

    const getSerieType = (values: any, dayIndex: number) => values.days[dayIndex].serieType;

    return (<Container>
        <ExerciseFiltersModal isOpen={modalOpen} onClose={turnOff}/>
        <FiltersContainer>
            <ExerciseFilterName/>
            <IconButton icon={faFilter} onClick={toggle} variant={'secondary'}>Filtrar</IconButton>
        </FiltersContainer>
        <ExercisesSwimlane/>
        <FieldArray name={'days'}>
            {
                ({form, push: pushDay, remove: removeDay}) => (
                    <DaysContainer>
                        {
                            form.values.days.map((day: RoutineDay, dayIndex: number) => (
                                <DayCard>
                                    <InteractiveRemoveButton onClick={() => removeDay(dayIndex)} onCorner
                                                             type={'button'}/>
                                    <Collapse title={() => <DayTitle>
                                        <Text size={'xs'} weight={'semiBold'}>Día {dayIndex + 1}</Text>
                                    </DayTitle>} initialOpen={true}>
                                        <DayContainer>
                                            <SerieTypeContainer>
                                                <FormRadioGroup label={'Tipo de serie'}
                                                                name={`days.${dayIndex}.serieType`}
                                                                options={serieType.options} render={serieType.render}/>
                                                {
                                                    getSerieType(form.values, dayIndex) === 'rounds' &&
                                                    <FormInput name={`days.${dayIndex}.roundsQuantity`}
                                                               placeholder={'Cantidad de rondas'}
                                                               type={'tel'}
                                                               fast/>
                                                }
                                            </SerieTypeContainer>
                                            <FieldArray name={`days.${dayIndex}.exerciseGroups`}>
                                                {
                                                    ({push: pushExerciseGroup, remove: removeExerciseGroup, move: moveExerciseGroup}) => (
                                                        getSerieType(form.values, dayIndex) === 'conventional' ?
                                                            <ConventionalExercisesForm form={form} dayIndex={dayIndex}
                                                                                       removeExerciseGroup={removeExerciseGroup}
                                                                                       onAddExerciseDrop={onAddExerciseDrop(pushExerciseGroup)}
                                                                                       onAddSuperserieDrop={onAddSuperSerieDrop(pushExerciseGroup)}
                                                                                       exercises={exercises}
                                                                                       move={moveExerciseGroup}
                                                            /> :
                                                            <RoundExercisesForm form={form}
                                                                                dayIndex={dayIndex}
                                                                                removeExerciseGroup={removeExerciseGroup}
                                                                                onAddExerciseDrop={onAddRoundExerciseDrop(pushExerciseGroup)}
                                                                                exercises={exercises}
                                                                                move={moveExerciseGroup}
                                                            />
                                                    )
                                                }
                                            </FieldArray>
                                            <FormInput name={`days.${dayIndex}.description`}
                                                       placeholder={'Descripción del día'}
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

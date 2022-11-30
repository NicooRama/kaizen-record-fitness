/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {PerformedSet, TrainingExerciseGroup} from "../../training.interface";
import {ExerciseMedia} from "../../../exercises/components/ExerciseMedia";
import {ExerciseContent} from "../../../routines/components/RoutineForm/containers/ExerciseContent";
import {Button, fontAwesomeToIcon, IconButton, mobileMediaQuery, Text, ThemeColorIndex} from '@consus/react-ui-v2';
import {Sets} from '../../../routines/components/Sets';
import {FieldArray, getIn, useFormikContext} from 'formik';
import {FormInput, FormSelect} from "@consus/react-forms-v2";
import {faArrowCircleDown, faArrowCircleUp, faList, faMinusCircle} from "@fortawesome/free-solid-svg-icons";
import {NextSet} from "../../training.utils";
import {Link} from 'react-router-dom';
import {useState} from "react";
import {queryParamsObjectToString} from "../../../core/router.utils";
import {Switcher} from "../../../shared/lib/@consus/react-ui-v2/Switcher";
import {faWpforms} from "@fortawesome/free-brands-svg-icons";
import {ExerciseInstructionsRow} from "../../../exercises/components/ExerciseInstructionsRow";
import {SimpleList} from "../../../shared/lib/@consus/react-ui-v2/SimpleList";

const Container = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

const PerformedSetsContainer = styled.div`
  padding-top: ${({theme}: any) => theme.spacing.md}px;
  display: grid;
  align-items: center;
  grid-column-gap: ${({theme}: any) => theme.spacing.xs}px;
  grid-row-gap: ${({theme}: any) => theme.spacing.lg}px;
  grid-template-columns: repeat(auto-fill, 150px);
`

const PerformedSetContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${({theme}: any) => theme.spacing.xxs}px;
  padding: ${({theme}: any) => theme.spacing.xs}px;
  border: ${({theme}: any) => theme.border};
  position: relative;
`

const FormInputSet = styled(FormInput)`
  width: 55px;

  input {
    text-align: center;
    padding: ${({theme}: any) => theme.spacing.xs}px;
  }
`

const ExerciseViewContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;

  & > button {
    margin-left: auto;

    ${mobileMediaQuery} {
      margin-left: 0;
    }
  }
`

const ExerciseMediaContainer = styled.div`
    padding: ${({theme}: any) => theme.spacing.xxs}px;
  border: ${({theme}: any) => theme.border};
  border-radius: ${({theme}: any) => theme.borderRadius}px;
  place-items: center;
  display: flex;
  justify-content: center;
`

const ExerciseHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${({theme}: any) => theme.spacing.xs}px;

  a {
    text-decoration: none;
  }

  & button {
    margin-left: auto;
  }
`

const ExerciseViewOptionContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

const ExerciseControlHeader = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: row;
  
  & > div:nth-child(2) {
    margin-left: auto;
  }
`

const NextTime = styled.div`
  display: flex;
  align-items: center;
  gap: ${({theme}: any) => theme.spacing.xxs}px;
  flex-wrap: wrap;
`

const SetNumber = styled(Text)`
  position: absolute;
  background-color: white;
  padding: 2px ${({theme}: any) => theme.spacing.xs}px;
  border: ${({theme}: any) => theme.border};
  border-radius: 25px;
  top: -${({theme}: any) => theme.spacing.md}px;
  left: calc(50% - ${({theme}: any) => theme.spacing.sm}px - 1px);
`

const SwitchButton = styled(IconButton)`
  padding: 0;
  border: 0;
  width: fit-content;

  &:focus {
    box-shadow: none;
  }

  ${mobileMediaQuery} {
    &.with-children {
      width: fit-content;
    }
  }
`

const ExerciseInstructionsTable = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-gap: ${({theme}: any) => theme.spacing.xs}px;

  ${mobileMediaQuery} {
    grid-template-columns: 1fr;
  }
`

interface Props {
    name: string;
    exerciseGroup: TrainingExerciseGroup;
}

const views = {
    form: {
        id: 'form',
        text: 'Ver instrucciones',
        changeTo: 'instructions',
        icon: faList
    },
    instructions: {
        id: 'instructions',
        text: 'Ver formulario',
        changeTo: 'form',
        icon: faWpforms
    }
}

export const TrainingNormalExerciseGroupForm = ({
                                                    name,
                                                    exerciseGroup
                                                }: Props) => {
    const {values, setFieldValue} = useFormikContext();
    const [exerciseView, setExerciseView] = useState<any>(views.form);

    const changeExerciseView = () => {
        setExerciseView(views[exerciseView.changeTo as 'form' | 'instructions']);
    };

    const exerciseIndex = 0;

    const exercise = exerciseGroup.exercises[exerciseIndex];
    const baseExercise = exercise.base;

    const exerciseName = `${name}.exercises.${exerciseIndex}`;
    const performedSetsName = `${exerciseName}.performedSets`;

    const setNextTime = (value: string) => {
        const actualValue = getIn(values, `${exerciseName}.nextSet`)
        setFieldValue(`${exerciseName}.nextSet`, actualValue !== value ? value : null);
    }

    const nextSetButtons = [
        {
            icon: faArrowCircleUp,
            color: 'success.normal',
            value: NextSet.increase,
            text: 'Aumenta',
        },
        {
            icon: faArrowCircleDown,
            color: 'error.normal',
            value: NextSet.decrease,
            text: 'Disminui',
        },
        {
            icon: faMinusCircle,
            color: 'warn.dark',
            value: NextSet.keep,
            text: 'Mantene',
        },
    ];

    const ExerciseControl = () => (
        <ExerciseViewOptionContainer>
            <ExerciseControlHeader>
                {
                    exerciseGroup.rest &&
                    <Text size={'sm'} tag={'span' as any}>Descansa <Text size={'sm'} weight={'semiBold'}
                                                                         tag={'span' as any}>{exerciseGroup.rest} segundos</Text> entre
                        series</Text>
                }
                <Sets size={'sm'} sets={exercise.sets}/>
            </ExerciseControlHeader>
            <FieldArray name={performedSetsName}>
                {
                    ({
                         form: {values},
                         push: pushPerformedSet,
                         pop: removeLastPerformedSet,
                     }) => (
                        <>
                            <PerformedSetsContainer>
                                {
                                    getIn(values, performedSetsName).map((performedSet: PerformedSet, performedSetIndex: number) => (
                                        <PerformedSetContainer>
                                            <SetNumber size={'xs'}>{performedSetIndex + 1}</SetNumber>
                                            <FormInputSet
                                                name={`${performedSetsName}.${performedSetIndex}.value`}
                                                fast/>
                                            <Text size={'xs'}>de</Text>
                                            <FormInputSet
                                                name={`${performedSetsName}.${performedSetIndex}.weight`}
                                                type={'number'}
                                                fast/>
                                        </PerformedSetContainer>
                                    ))
                                }
                            </PerformedSetsContainer>
                        </>
                    )
                }
            </FieldArray>
            <NextTime>
                <Text size={'sm'}>
                    La siguiente vez que hagas este ejercicio
                </Text>
                {
                    nextSetButtons.map((config) => (
                        <IconButton icon={config.icon} circle color={config.color as ThemeColorIndex}
                                    variant={'secondary'}
                                    onClick={() => setNextTime(config.value)}
                                    active={getIn(values, `${exerciseName}.nextSet`) === config.value}>{config.text}</IconButton>
                    ))
                }
                <Text size={'sm'}>
                    el peso
                </Text>
            </NextTime>
        </ExerciseViewOptionContainer>
    )

    const shouldDo = baseExercise?.howTo?.shouldDo || [];
    const shouldNotDo = baseExercise?.howTo?.shouldDo || [];

    const ExerciseInstructions = () => (
        <ExerciseViewOptionContainer>
            <>
                <ExerciseInstructionsRow title={'Pasos'}
                                         showEmpty={baseExercise.steps.length === 0}
                >
                    <SimpleList items={baseExercise.steps}/>
                </ExerciseInstructionsRow>
                <ExerciseInstructionsRow title={'Observaciones'}
                                         showEmpty={baseExercise.observations.length === 0}
                >
                    <SimpleList items={baseExercise.observations} type={'unordered'}/>
                </ExerciseInstructionsRow>
                <ExerciseInstructionsTable>
                    <ExerciseInstructionsRow title={'Como hacer el ejercicio'}
                                             showEmpty={shouldDo.length === 0}
                    >
                        <SimpleList items={shouldDo} type={'unordered'}/>
                    </ExerciseInstructionsRow>
                    <ExerciseInstructionsRow title={'Errores comunes'}
                                             showEmpty={shouldNotDo.length === 0}
                    >
                        <SimpleList items={shouldNotDo} type={'unordered'}/>
                    </ExerciseInstructionsRow>
                </ExerciseInstructionsTable>
            </>
        </ExerciseViewOptionContainer>
    )

    return (<Container>
        <ExerciseHeader>
            <Link to={`/ejercicios/${baseExercise._id}`}>
                <Text size={'sm'} weight={'semiBold'}>{baseExercise.name}</Text>
            </Link>
            <SwitchButton type={'button'} icon={exerciseView.icon} onClick={changeExerciseView}
                          variant={'tertiary'}>{exerciseView.text}</SwitchButton>
        </ExerciseHeader>
        <ExerciseContent>
            <ExerciseMediaContainer>
                <ExerciseMedia exercise={baseExercise}/>
            </ExerciseMediaContainer>
            <ExerciseViewContainer>
                {
                    exerciseView.id === 'form' ? <ExerciseControl/> : <ExerciseInstructions/>
                }
            </ExerciseViewContainer>
        </ExerciseContent>

    </Container>)
};

/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {TrainingDay, TrainingExerciseGroup} from "../../training.interface";
import {ExerciseMedia} from "../../../exercises/components/ExerciseMedia";
import {ExerciseContent} from "../../../routines/components/RoutineForm/containers/ExerciseContent";
import {mobileMediaQuery, Text} from '@consus/react-ui-v2';
import {Sets} from '../../../routines/components/Sets';
import {Link} from 'react-router-dom';
import {PerformedSetsForm} from "./PerformedSetsForm";
import {NextTimeForm} from "./NextTimeForm";
import {RestDescription} from "./RestDescription";
import {getNames} from "./tracingTraining.utils";
import {TrainingExerciseInstructions} from "./TrainingExerciseInstructions";
import {exerciseFormViews, SwitchFormViewButton} from "./SwitchFormViewButton";
import {useSwitchView} from "./useSwitchView";
import {ExerciseMediaContainer} from "./ExerciseMediaContainer";
import {ExerciseControlHeader} from './ExerciseControlHeader';
import {getPreviousExercise} from "../../training.utils";
import {NextSetButtons} from "./NextSetButtons";
import {NextTimeIcon} from "../NextTimeIcon";
import {ExerciseNameContainer} from "./ExerciseNameContainer";

const Container = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
  padding-bottom: ${({theme}: any) => theme.spacing.xs}px;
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

interface Props {
    name: string;
    exerciseGroup: TrainingExerciseGroup;
    previousDays: TrainingDay[];
}

export const TrainingNormalExerciseGroupForm = ({
                                                    name,
                                                    exerciseGroup,
                                                    previousDays
                                                }: Props) => {
    const [exerciseView, changeExerciseView] = useSwitchView(exerciseFormViews, exerciseFormViews.form);
    const exerciseIndex = 0;

    const exercise = exerciseGroup.exercises[exerciseIndex];
    const previousExercise = getPreviousExercise(previousDays, exercise);
    const baseExercise = exercise.base;

    const {
        performedSetsName,
        nextSetName,
    } = getNames(name, exerciseIndex);

    const nextSetButtonConfig = previousExercise?.nextSet && NextSetButtons.find(config => config.value === previousExercise.nextSet);


    return (<Container>
        <ExerciseHeader>
            <ExerciseNameContainer>
                <Link to={`/ejercicios/${baseExercise._id}`}>
                    <Text size={'sm'} weight={'semiBold'}>{baseExercise.name}</Text>
                </Link>
                {
                    nextSetButtonConfig && <NextTimeIcon {...nextSetButtonConfig} />
                }
            </ExerciseNameContainer>
            <SwitchFormViewButton type={'button'} icon={exerciseView.icon} onClick={changeExerciseView}
                                  variant={'tertiary'}>{exerciseView.text}</SwitchFormViewButton>
        </ExerciseHeader>
        <ExerciseContent>
            <ExerciseMediaContainer>
                <ExerciseMedia exercise={baseExercise}/>
            </ExerciseMediaContainer>
            <ExerciseViewContainer>
                <ExerciseViewOptionContainer>
                    {
                        exerciseView.id === 'form' ? <>
                            <ExerciseControlHeader>
                                <RestDescription rest={exerciseGroup.rest}/>
                                <Sets size={'sm'} sets={exercise.sets}/>
                            </ExerciseControlHeader>
                            <PerformedSetsForm name={performedSetsName} previousExercise={previousExercise}/>
                            <NextTimeForm name={nextSetName}/>
                        </> : <TrainingExerciseInstructions trainingExercise={exercise}/>
                    }
                </ExerciseViewOptionContainer>
            </ExerciseViewContainer>
        </ExerciseContent>
    </Container>)
};

/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {TrainingDay, TrainingExerciseGroup} from "../../../training.interface";
import {ExerciseMedia} from "../../../../exercises/components/ExerciseMedia";
import {ExerciseContent} from "../../../../routines/components/RoutineForm/containers/ExerciseContent";
import {Text} from '@consus/react-ui-v2';
import {Sets} from '../../../../routines/components/Sets';
import {Link} from 'react-router-dom';
import {PerformedSetsForm} from "./components/PerformedSetsForm";
import {NextTimeForm} from "./components/NextTimeForm";
import {RestDescription} from "./components/RestDescription";
import {getNames} from "../tracingTraining.utils";
import {TrainingExerciseInstructions} from "./components/TrainingExerciseInstructions";
import {exerciseFormViews, SwitchFormViewButton} from "./components/SwitchFormViewButton";
import {useSwitchView} from "../useSwitchView";
import {ExerciseMediaContainer} from "./components/ExerciseMediaContainer";
import {ExerciseControlHeader} from './components/ExerciseControlHeader';
import {getPreviousExercise, getPreviousExercises} from "../../../training.utils";
import {NextSetButtons} from "../NextSetButtons";
import {NextTimeIcon} from "../../NextTimeIcon";
import {ExerciseNameContainer} from "../ExerciseNameContainer";
import {ExerciseHistoryIcon} from "./components/ExerciseHistoryIcon";
import {ExerciseHeader} from "./components/ExerciseHeader";
import {ExerciseViewContainer} from "./components/ExerciseViewContainer";
import {ExerciseViewOptionContainer} from './components/ExerciseViewOptionContainer';

const Container = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
  padding-bottom: ${({theme}: any) => theme.spacing.xs}px;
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
    const previousExercises = getPreviousExercises(previousDays, exercise);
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
                {
                    previousExercises.length > 0 && <ExerciseHistoryIcon exercises={previousExercises}/>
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

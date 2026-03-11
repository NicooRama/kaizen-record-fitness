import styled from 'styled-components';
import {TrainingDay, TrainingExerciseGroup} from "../../../training.interface";
import {ExerciseMedia} from "../../../../exercises/components/ExerciseMedia";
import {ExerciseContent} from "../../../../routines/components/RoutineForm/containers/ExerciseContent";
import {Text} from '@consus/react-ui';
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
import {getPreviousExercise, getPreviousExercises, getPreviousObservations} from "../../../training.utils";
import {NextSetButtons} from "../NextSetButtons";
import {NextTimeIcon} from "../../NextTimeIcon";
import {ExerciseNameContainer} from "../ExerciseNameContainer";
import {ExerciseHistoryIcon} from "./components/ExerciseHistoryIcon";
import {ExerciseHeader} from "./components/ExerciseHeader";
import {ExerciseViewContainer} from "./components/ExerciseViewContainer";
import {ExerciseViewOptionContainer} from './components/ExerciseViewOptionContainer';
import {TrainingExerciseHeader} from "./components/TrainingExerciseHeader";
import {ExerciseObservationsForm} from "./components/ExerciseObservationsForm";
import {ExerciseImage} from "../../../../exercises/components/ExerciseImage";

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
    const previousObservations = getPreviousObservations(previousExercises);
    const baseExercise = exercise.base;

    const {
        performedSetsName,
        nextSetName,
        observationsName,
    } = getNames(name, exerciseIndex);

    const nextSetButtonConfig = previousExercise?.nextSet && NextSetButtons.find(config => config.value === previousExercise.nextSet);


    return (<Container>
        <TrainingExerciseHeader baseExercise={baseExercise}
                                changeExerciseView={changeExerciseView}
                                exerciseView={exerciseView}
                                nextSetButtonConfig={nextSetButtonConfig}
                                previousExercises={previousExercises}/>
        <ExerciseContent>
            <ExerciseMediaContainer>
                {/*<ExerciseMedia exercise={baseExercise}/>*/}
                <ExerciseImage image={baseExercise.images?.[0]} fullSize name={baseExercise.name}/>
                {/*<img src={baseExercise.images?.[0]?.storedUrl} style={{*/}
                {/*    width: '100%',*/}
                {/*    height: 'auto',*/}
                {/*    objectFit: 'contain',*/}
                {/*}}*/}
                {/*     alt={baseExercise.name}*/}
                {/*/>*/}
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
                            <ExerciseObservationsForm name={observationsName}
                                                      previousObservations={previousObservations}/>
                        </> : <TrainingExerciseInstructions trainingExercise={exercise}/>
                    }
                </ExerciseViewOptionContainer>
            </ExerciseViewContainer>
        </ExerciseContent>
    </Container>)
};

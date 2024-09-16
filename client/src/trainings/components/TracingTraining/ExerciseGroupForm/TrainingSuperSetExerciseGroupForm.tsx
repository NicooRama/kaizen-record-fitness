
import styled from 'styled-components';
import {TrainingDay, TrainingExercise, TrainingExerciseGroup} from "../../../training.interface";
import {useSwitchView} from "../useSwitchView";
import {FieldArray, getIn} from "formik";
import {Divider, fontAwesomeToIcon, Icon, Text} from "@consus/react-ui";
import {ExerciseContent} from "../../../../routines/components/RoutineForm/containers/ExerciseContent";
import {ExerciseMedia} from "../../../../exercises/components/ExerciseMedia";
import {Link} from "react-router-dom";
import {exerciseFormViews, SwitchFormViewButton} from "./components/SwitchFormViewButton";
import {ExerciseMediaContainer} from "./components/ExerciseMediaContainer";
import {TrainingExerciseInstructions} from "./components/TrainingExerciseInstructions";
import {ExerciseControlHeader} from "./components/ExerciseControlHeader";
import {RestDescription} from "./components/RestDescription";
import {Sets} from "../../../../routines/components/Sets";
import {PerformedSetsForm} from "./components/PerformedSetsForm";
import {NextTimeForm} from "./components/NextTimeForm";
import {getNames} from "../tracingTraining.utils";
import {faFireAlt} from "@fortawesome/free-solid-svg-icons";
import {getPreviousExercise, getPreviousExercises, getPreviousObservations} from "../../../training.utils";
import {ExerciseNameContainer} from "../ExerciseNameContainer";
import {NextTimeIcon} from "../../NextTimeIcon";
import {NextSetButtons} from "../NextSetButtons";
import {ExerciseHeader} from "./components/ExerciseHeader";
import {ExerciseHistoryIcon} from "./components/ExerciseHistoryIcon";
import {ExerciseViewContainer} from './components/ExerciseViewContainer';
import {ExerciseViewOptionContainer} from './components/ExerciseViewOptionContainer';
import {TrainingExerciseHeader} from "./components/TrainingExerciseHeader";
import {ExerciseObservationsForm} from "./components/ExerciseObservationsForm";

const Container = styled.div`
  border-top: ${({theme}: any) => theme.border};
  border-bottom: ${({theme}: any) => theme.border};
  border-color: ${({theme}: any) => theme.colors.primary.normal};
  margin: 0 -${({theme}: any) => theme.spacing.md}px;
  padding: ${({theme}: any) => theme.spacing.xs}px ${({theme}: any) => theme.spacing.md}px;
  padding-top: ${({theme}: any) => theme.spacing.sm}px;
  margin-top: ${({theme}: any) => theme.spacing.sm}px;
  position: relative;
`

const ExercisesContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

const Title = styled.div`
  border: ${({theme}: any) => theme.border};
  border-radius: ${({theme}: any) => theme.borderRadius}px;
  border-color: ${({theme}: any) => theme.colors.primary.normal};
  background-color: white;
  display: flex;
  flex-direction: row;
  gap: ${({theme}: any) => theme.spacing.xxs}px;
  align-items: center;
  width: fit-content;
  padding: ${({theme}: any) => theme.spacing.xxs}px;
  position: absolute;
  top: -${({theme}: any) => theme.spacing.md}px;
  left: ${({theme}: any) => theme.spacing.md}px;
`


interface Props {
    name: string;
    exerciseGroup: TrainingExerciseGroup;
    previousDays: TrainingDay[];
}

export const TrainingSuperSetExerciseGroupForm = ({
                                                      name,
                                                      exerciseGroup,
                                                      previousDays
                                                  }: Props) => {
    const [exerciseView, changeExerciseView] = useSwitchView(exerciseFormViews, exerciseFormViews.form);

    return (<Container>
        <Title>
            <Text size='xs'>Super serie</Text>
            <Icon icon={fontAwesomeToIcon(faFireAlt)} width={12} height={12}/>
        </Title>
        <FieldArray name={`${name}.exercises`}>
            {
                ({form: {values}, push: pushExercise, remove: removeExercise, move: moveExercise}) => (
                    <ExercisesContainer>
                        {
                            getIn(values, `${name}.exercises`).map((exercise: TrainingExercise, exerciseIndex: number) => {
                                const baseExercise = exercise.base;
                                const {
                                    performedSetsName,
                                    nextSetName,
                                    observationsName,
                                } = getNames(name, exerciseIndex);

                                const previousExercise = getPreviousExercise(previousDays, exercise);
                                const previousExercises = getPreviousExercises(previousDays, exercise);
                                const previousObservations = getPreviousObservations(previousExercises);
                                const nextSetButtonConfig = previousExercise?.nextSet && NextSetButtons.find(config => config.value === previousExercise.nextSet);

                                return (
                                    <>
                                        <TrainingExerciseHeader baseExercise={baseExercise}
                                                                changeExerciseView={changeExerciseView}
                                                                exerciseView={exerciseView}
                                                                nextSetButtonConfig={nextSetButtonConfig}
                                                                previousExercises={previousExercises}/>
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
                                                                <ExerciseObservationsForm name={observationsName} previousObservations={previousObservations}/>
                                                            </> :
                                                            <TrainingExerciseInstructions trainingExercise={exercise}/>
                                                    }
                                                </ExerciseViewOptionContainer>
                                            </ExerciseViewContainer>
                                        </ExerciseContent>
                                        {getIn(values, `${name}.exercises`).length - 1 !== exerciseIndex && <Divider />}
                                    </>
                                )
                            })
                        }
                    </ExercisesContainer>
                )
            }
        </FieldArray>
    </Container>)
};

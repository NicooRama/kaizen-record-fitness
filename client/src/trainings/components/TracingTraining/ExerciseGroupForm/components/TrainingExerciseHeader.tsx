/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {ExerciseHeader} from "./ExerciseHeader";
import {ExerciseNameContainer} from "../../ExerciseNameContainer";
import {Link} from "react-router-dom";
import {Text} from "@consus/react-ui-v2";
import {NextTimeIcon} from "../../../NextTimeIcon";
import {ExerciseHistoryIcon} from "./ExerciseHistoryIcon";
import {ExerciseFormView, SwitchFormViewButton} from "./SwitchFormViewButton";
import {Exercise} from '../../../../../exercises/exercise.interface';
import {TrainingExercise} from "../../../../training.interface";
import {NextSetButtonConfig} from "../../NextSetButtons";

interface Props {
    baseExercise: Exercise;
    previousExercises: TrainingExercise[];
    nextSetButtonConfig: NextSetButtonConfig | undefined;
    exerciseView: ExerciseFormView;
    changeExerciseView: () => void;
}

export const TrainingExerciseHeader = ({
                                           baseExercise,
                                           previousExercises,
                                           nextSetButtonConfig,
                                           exerciseView,
                                           changeExerciseView
                                       }: Props) => {
    const id = baseExercise.baseId || baseExercise._id;

    return (<ExerciseHeader>
        <ExerciseNameContainer>
            <Link to={`/entrenamientos/ejercicios/${id}`}>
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
    </ExerciseHeader>)
};


import styled from 'styled-components';
import {ExerciseInstructionsRow} from "../ExerciseInstructionsRow";
import {SimpleList} from "../../../shared/lib/@consus/react-ui/SimpleList";
import {Exercise} from "../../exercise.interface";
import {Text, FlexContainer} from "@consus/react-ui";

interface Props {
    exercise: Exercise;
}


export const ExerciseInstructionsDetails = ({exercise}: Props) => {

    return (<>

        <ExerciseInstructionsRow title={'Observaciones'}
                                 showEmpty={exercise.observations.length === 0}
        >
            <SimpleList items={exercise.observations} type={'unordered'}/>
        </ExerciseInstructionsRow>
    </>)
};

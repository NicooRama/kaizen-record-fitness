/** @jsxImportSource @emotion/react */

import styled from "@emotion/styled";
import {Exercise} from "../exercise.interface";
import {ExerciseCard} from "./ExerciseCard";
import {Grid} from "../../shared/lib/layout";
import {mobileMediaQuery} from "@consus/react-ui-v2";

const Container = styled(Grid({columns: '1fr 1fr 1fr', gap: 'xs'}))`
  height: fit-content;

  ${mobileMediaQuery} {
    grid-template-columns: 1fr;
  }
`

interface Props {
    exercises: Exercise[];
    onClick: (event: any, exercise: Exercise) => void;
}

export const ExerciseCards = ({exercises, onClick}: Props) => {
    return (<Container>
        {
            exercises.map(exercise => <ExerciseCard exercise={exercise} key={exercise._id} onClick={onClick}/>)
        }
    </Container>)
};

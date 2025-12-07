

import styled from "styled-components";
import {Exercise} from "../exercise.interface";
import {ExerciseCard} from "./ExerciseCard/ExerciseCard";
import {Grid} from "../../shared/lib/layout";
import {GridContainer, mobileMediaQuery} from "@consus/react-ui";

const Container = styled(GridContainer).attrs({columns: 3, gap: 'sm'})`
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

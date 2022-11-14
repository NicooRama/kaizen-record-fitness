/** @jsxImportSource @emotion/react */
import {swiperScrollBar} from '@consus/react-ui-v2';
import styled from '@emotion/styled';
import {Exercise} from '../exercise.interface';
import {ExerciseCard} from "./ExerciseCard";

const Container = styled.div`
  display: flex;
  height: fit-content;
  flex-direction: row;
  gap: ${({theme}: any) => theme.spacing.md}px;
  padding-bottom: ${({theme}: any) => theme.spacing.xxs}px;
  ${({theme}: any) => swiperScrollBar(theme)};
  flex-wrap: nowrap;

  .exercise-card {
    height: auto;
    flex-basis: 250px;
    flex-grow: 0;
    flex-shrink: 0;
    /* white-space: pre-wrap; */
    word-wrap: break-word;
    white-space: pre-wrap;
    word-break: break-word;

    .exercise-media {
      .exercise-image {
        img {
          max-height: 200px;
          width: auto;
          height: auto;
          max-width: 100%;
        }
      }   
    }

    .exercise-image {
      min-height: 200px;
      height: 200px;
    }
  }
`

interface Props {
    exercises: Exercise[];
}

export const ExercisesSwimlane = ({
                                      exercises,
                                  }: Props) => {
    return (<Container>
        {
            exercises.map(exercise => <ExerciseCard
                draggable={true}
                exercise={exercise}
                key={exercise._id} onClick={() => {
            }}/>)
        }
    </Container>)
};

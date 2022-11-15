/** @jsxImportSource @emotion/react */
import {SkeletonCard, swiperScrollBar} from '@consus/react-ui-v2';
import styled from '@emotion/styled';
import {Exercise} from '../exercise.interface';
import {ExerciseCard} from "./ExerciseCard";
import {useInView} from "react-intersection-observer";
import {useInfiniteExercises} from "../exercise.hooks";
import {useEffect} from "react";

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
}

export const SkeletonExerciseCard = styled(SkeletonCard)`
  height: auto;
  min-width: 250px;
  min-height: 325px;
`

export const ExercisesSwimlane = ({
                                  }: Props) => {
    const [exercises,
        loading,
        fetchNextPage,
    ] = useInfiniteExercises();
    const {ref: loadMoreRef, inView} = useInView();

    useEffect(() => {
        if (inView) {
            fetchNextPage();
        }
    }, [inView]);

    return (<Container>
        {
            exercises.map(exercise => <ExerciseCard
                draggable={true}
                exercise={exercise}
                key={exercise._id} onClick={() => {
            }}/>)
        }
        {
            loading && <SkeletonExerciseCard />
        }
        <div ref={loadMoreRef} />
    </Container>)
};

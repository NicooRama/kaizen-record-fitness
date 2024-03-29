
import styled from 'styled-components';
import {Grid} from "../../shared/lib/layout";
import {mobileMediaQuery} from "@consus/react-ui";
import { SkeletonExerciseCard } from './SkeletonExerciseCard';

const Container = styled(Grid({columns: '1fr 1fr 1fr', gap: 'xs'}))`
  height: fit-content;

  ${mobileMediaQuery} {
    grid-template-columns: 1fr;
  }
`

export const SkeletonExerciseCards = () => {
    return (<Container>
        <SkeletonExerciseCard />
        <SkeletonExerciseCard />
        <SkeletonExerciseCard />
        <SkeletonExerciseCard />
        <SkeletonExerciseCard />
        <SkeletonExerciseCard />
        <SkeletonExerciseCard />
        <SkeletonExerciseCard />
        <SkeletonExerciseCard />
        <SkeletonExerciseCard />
        <SkeletonExerciseCard />
        <SkeletonExerciseCard />
    </Container>)
};

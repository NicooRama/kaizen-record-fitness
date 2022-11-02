/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {Grid} from "../../shared/lib/layout";
import {mobileMediaQuery} from "@consus/react-ui-v2";
import { SkeletonExerciseCard } from './SkeletonExerciseCard';

const Container = styled(Grid({columns: '1fr 1fr 1fr', gap: 'xs'}))`
  height: fit-content;

  ${mobileMediaQuery} {
    grid-template-columns: 1fr;
  }
`

interface Props {
}

export const SkeletonExerciseCards = ({}: Props) => {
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



import { Button, Container, mobileMediaQuery, SkeletonLoader, Text, GridContainer } from "@consus/react-ui";
import styled from "styled-components";
import { Grid } from "../shared/lib/layout";
import { ExerciseCards } from "./components/ExerciseCards";
import { useInfiniteExercises } from "./exercise.hooks";
import { ExerciseFilters } from "./components/ExerciseFilters/ExerciseFilters";
import { useStatics } from "../statics/static.hooks";
import { useEffect } from "react";
import { SkeletonExerciseCards } from "./components/SkeletonExerciseCards";
import { useInView } from "react-intersection-observer";
import { usePageHooks } from "../core/page.hooks";
import { ExerciseFiltersSkeleton } from "./components/ExerciseFilters/ExerciseFiltersSkeleton";

export const Content = styled(Grid({
    columns: '1fr 4fr',
    gap: 'md'
}))`
  ${mobileMediaQuery} {
    grid-template-columns: 1fr;
  }
`

export const ExerciseCardsContainer = styled(Grid({
    columns: '1fr',
    gap: 'md'
}))`
  height: fit-content
`

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }: any) => theme.spacing.sm}px;
  place-items: center;
  place-content: center;
  min-height: 250px;
`

export const ExercisePage = () => {
    const [exercises,
        fetching,
        fetchNextPage,
    ] = useInfiniteExercises();
    const { ref: loadMoreRef, inView } = useInView();

    const loading = fetching;

    const {
        modalities,
        groups,
        actions,
        equipments,
        muscles,
        secondaryMuscles,
        loadingStatics
    } = useStatics();

    const { cleanFilters, viewDetails } = usePageHooks('ejercicios');

    useEffect(() => {
        if (inView) {
            fetchNextPage();
        }
    }, [inView]);

    return (<Container>
        <GridContainer gap='lg'>
            <Text size='xlg' weight='bold'>Ejercicios</Text>
            <Content>
                <SkeletonLoader loading={loadingStatics} skeleton={<ExerciseFiltersSkeleton />}>
                    <ExerciseFilters groups={groups}
                        actions={actions}
                        equipments={equipments}
                        modalities={modalities}
                        muscles={muscles}
                        secondaryMuscles={secondaryMuscles}
                    />
                </SkeletonLoader>
                <ExerciseCardsContainer>
                    <ExerciseCards exercises={exercises} onClick={viewDetails} />
                    {
                        loading && <SkeletonExerciseCards />
                    }
                    {
                        !loading && exercises.length === 0 &&
                        <EmptyState>
                            <Text size={'md'} weight={'semiBold'} color={'fade'}>
                                No se ha encontrado ningun ejercicio para los filtros seleccionados.
                            </Text>
                            <Button variant={'secondary'} onClick={cleanFilters}>Limpiar filtros</Button>
                        </EmptyState>
                    }
                </ExerciseCardsContainer>
                <div ref={loadMoreRef} />
            </Content>
        </GridContainer>
    </Container>)
};

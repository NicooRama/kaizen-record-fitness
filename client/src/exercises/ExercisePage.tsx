import {Container, GridContainer, mobileMediaQuery, SkeletonLoader, Text} from "@consus/react-ui";
import styled from "styled-components";
import {Grid} from "../shared/lib/layout";
import {ExerciseCards} from "./components/ExerciseCards";
import {useInfiniteExercises} from "./exercise.hooks";
import {ExerciseFilters} from "./components/ExerciseFilters/ExerciseFilters";
import {useStatics} from "../statics/static.hooks";
import {useEffect} from "react";
import {SkeletonExerciseCards} from "./components/SkeletonExerciseCards";
import {useInView} from "react-intersection-observer";
import {usePageHooks} from "../core/page.hooks";
import {ExerciseFiltersSkeleton} from "./components/ExerciseFilters/ExerciseFiltersSkeleton";
import {GridEmptyStateConnected} from "../shared/lib/@consus/react-ui/GridData/GridEmptyState/GridEmptyStateConnected";
import {useGridData} from "../shared/lib/@consus/react-ui/GridData/GridEmptyState/useGridData";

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

    const { viewDetails } = usePageHooks(`ejercicios`);
    const { isEmpty } = useGridData({
        items: exercises,
        loading
    })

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
                        isEmpty && <GridEmptyStateConnected title={'No se ha encontrado ningun ejercicio para los filtros seleccionados.'}/>
                    }
                </ExerciseCardsContainer>
                <div ref={loadMoreRef} />
            </Content>
        </GridContainer>
    </Container>)
};

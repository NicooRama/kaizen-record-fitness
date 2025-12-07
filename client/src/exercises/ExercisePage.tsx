import {Button, Container, FlexContainer, GridContainer, mobileMediaQuery, Text} from "@consus/react-ui";
import styled from "styled-components";
import {Grid} from "../shared/lib/layout";
import {ExerciseCards} from "./components/ExerciseCards";
import {useInfiniteExercises} from "./exercise.hooks";
import {useEffect, useState} from "react";
import {SkeletonExerciseCards} from "./components/SkeletonExerciseCards";
import {useInView} from "react-intersection-observer";
import {usePageHooks} from "../core/page.hooks";
import {ExerciseFiltersModal} from "./components/ExerciseFiltersModal";
import {GridEmptyStateConnected} from "../shared/lib/@consus/react-ui/GridData/GridEmptyState/GridEmptyStateConnected";
import {useGridData} from "../shared/lib/@consus/react-ui/GridData/GridEmptyState/useGridData";
import {FilterName} from "../shared/lib/@consus/react-ui/filters/FilterName";
import {GridHeader} from "../shared/lib/@consus/react-ui/GridData/GridHeader/GridHeader";
import {
    faClock,
    faSortAlphaDown,
    faSortAlphaUp
} from "@fortawesome/free-solid-svg-icons";

export const Content = styled(Grid({
    columns: '1fr',
    gap: 'md'
}))`
    ${mobileMediaQuery} {
        grid-template-columns: 1fr;
    }
`

export const StyledFilterName = styled(FilterName)`
    height: 100%;
    box-sizing: border-box;
`

export const ExerciseCardsContainer = styled(Grid({
    columns: '1fr',
    gap: 'md'
}))`
    height: fit-content
`

export const ExercisePage = () => {
    const [exercises,
        totalExercises,
        fetching,
        fetchNextPage,
    ] = useInfiniteExercises();
    const {ref: loadMoreRef, inView} = useInView();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const loading = fetching;

    const {viewDetails} = usePageHooks(`ejercicios`);
    const {isEmpty} = useGridData({
        items: exercises,
        loading
    })

    const sortOptions = [
        {value: '-updatedAt', label: 'Última actualización (reciente primero)', icon: faClock},
        {value: 'updatedAt', label: 'Última actualización (antiguo primero)', icon: faClock},
        {value: 'name', label: 'Nombre (A-Z)', icon: faSortAlphaDown},
        {value: '-name', label: 'Nombre (Z-A)', icon: faSortAlphaUp},
    ];

    useEffect(() => {
        if (inView) {
            fetchNextPage();
        }
    }, [inView]);

    return (<Container>
        <GridContainer gap='lg'>
            <Text size='xlg' weight='bold'>Ejercicios</Text>
            <FlexContainer gap={'md'} direction={'column'}>
                <GridContainer columns={'1fr auto'}>
                    <StyledFilterName/>
                    <Button onClick={() => setIsModalOpen(true)}>Filtros</Button>
                </GridContainer>
                <GridHeader itemsCount={totalExercises} itemsText={'ejercicios'} sortOptions={sortOptions} defaultSortOption={'name'} />
                <Content>
                    <ExerciseCardsContainer>
                        <ExerciseCards exercises={exercises} onClick={viewDetails}/>
                        {
                            loading && <SkeletonExerciseCards/>
                        }
                        {
                            isEmpty && <GridEmptyStateConnected
                                title={'No se ha encontrado ningun ejercicio para los filtros seleccionados.'}/>
                        }
                    </ExerciseCardsContainer>
                    <div ref={loadMoreRef}/>
                </Content>
            </FlexContainer>
        </GridContainer>
        <ExerciseFiltersModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}/>
    </Container>)
};

/** @jsxImportSource @emotion/react */

import {Container, mobileMediaQuery, SkeletonLoader, Text, Button} from "@consus/react-ui-v2";
import styled from "@emotion/styled";
import {Grid} from "../shared/lib/layout";
import {ExerciseCards} from "./components/ExerciseCards";
import {useInfiniteExercises} from "./exercise.hooks";
import {ExerciseFilters} from "./components/ExerciseFilters";
import {Static} from "../statics/static.interfaces";
import {useStatics} from "../statics/static.hooks";
import {useEffect} from "react";
import {useQueryParams} from "../core/router.hooks";
import {SkeletonExerciseCards} from "./components/SkeletonExerciseCards";
import {useHistory} from "react-router-dom";
import {queryParamsObjectToString} from "../core/router.utils";
import {Exercise} from "./exercise.interface";
import {useInView} from "react-intersection-observer";

interface Props {
}

export const Content = styled(Grid({
    columns: '1fr 3fr',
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
  gap: ${({theme}: any) => theme.spacing.sm}px;
  place-items: center;
  place-content: center;
  min-height: 250px;
`

export const ExercisePage = ({}: Props) => {
    const [exercises,
        fetching,
        fetchNextPage,
    ] = useInfiniteExercises();
    const {ref: loadMoreRef, inView} = useInView();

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

    const history = useHistory();

    useEffect(() => {
        if (inView) {
            fetchNextPage();
        }
    }, [inView]);

    const cleanFilters = () => {
        history.push({
            search: ''
        });
    }

    const viewExerciseDetails = ({_id}: Exercise) => {
        history.push(`/ejercicios/${_id}`);
    }

    return (<Container>
        <Content>
            <ExerciseFilters groups={groups}
                             actions={actions}
                             equipments={equipments}
                             modalities={modalities}
                             muscles={muscles}
                             secondaryMuscles={secondaryMuscles}
            />
            <ExerciseCardsContainer>
                <ExerciseCards exercises={exercises} onClick={viewExerciseDetails}/>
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
    </Container>)
};

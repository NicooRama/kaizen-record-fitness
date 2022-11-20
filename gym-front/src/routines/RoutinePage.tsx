/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {useRoutines} from "./routine.hooks";
import {Routine} from "./routine.interface";
import {RoutineCard} from "./components/RoutineCard";
import {usePageHooks} from "../core/page.hooks";
import {Container} from '@consus/react-ui-v2';

const Content = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({theme}: any) => theme.spacing.sm}px;
`

interface Props {
}

export const RoutinePage = ({}: Props) => {
    const [routines, loading] = useRoutines();
    const { cleanFilters, viewDetails } = usePageHooks('rutinas');

    return (<Container>
        <Content>
            {
                routines.map((routine: Routine) => <RoutineCard routine={routine} onClick={viewDetails}/>)
            }
        </Content>
    </Container>)
};

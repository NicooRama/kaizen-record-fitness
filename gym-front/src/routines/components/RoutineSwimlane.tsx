/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {useRoutines} from "../routine.hooks";
import {RoutineCard} from "./RoutineCard";
import {Routine} from "../routine.interface";
import {history} from "../../shared/history";
import {swiperScrollBar} from '@consus/react-ui-v2';

const Container = styled.div`
  display: flex;
  flex-direction: row;
  gap: ${({theme}: any) => theme.spacing.md}px;
  padding-bottom: ${({theme}: any) => theme.spacing.xxs}px;
  ${({theme}: any) => swiperScrollBar(theme)};
  flex-wrap: nowrap;
  height: 600px;
`

const StyledRoutineCard = styled(RoutineCard)`
  height: fill-available;

  & > div:first-of-type {
    height: 100%;
  }
`

interface Props {
    onClick: (routine: Routine) => void;
    selectedRoutine: Routine | null;
}

export const RoutineSwimlane = ({onClick, selectedRoutine}: Props) => {
    const [routines, loading] = useRoutines();

    const onDetailsClick = (routine: Routine) => {
        history.push(`/rutinas/${routine._id}/detalle`);
    }

    return (<Container>
        {
            routines.map((routine: Routine) => <StyledRoutineCard routine={routine}
                                                                  active={routine === selectedRoutine}
                                                                  onBodyClick={() => onClick(routine)}
                                                                  onRemove={async () => {
                                                                  }}
                                                                  showControlButtons={false}
                                                                  onDetailsClick={() => onDetailsClick(routine)}/>)
        }
    </Container>)
};


import styled from 'styled-components';
import {RoutineCard} from "../RoutineCard";
import {Routine} from "../../routine.interface";
import {history} from "../../../shared/history";
import { RoutineSwimlaneContainer } from './RoutineSwimlaneContainer';

const StyledRoutineCard = styled(RoutineCard)`
  height: fill-available;

  & > div:first-of-type {
    height: 100%;
  }
`

interface Props {
    routines: Routine[];
    onClick: (routine: Routine) => void;
    selectedRoutine: Routine | null;
}

export const RoutineSwimlane = ({routines, onClick, selectedRoutine}: Props) => {
    const onDetailsClick = (routine: Routine) => {
        history.push(`/rutinas/${routine._id}/detalle`);
    }

    return (<RoutineSwimlaneContainer>
        {
            routines.map((routine: Routine) => <StyledRoutineCard routine={routine}
                                                                  active={routine === selectedRoutine}
                                                                  onBodyClick={() => onClick(routine)}
                                                                  onRemove={async () => {
                                                                  }}
                                                                  showControlButtons={false}
                                                                  onDetailsClick={() => onDetailsClick(routine)}
                                                                  onCopyClick={() => {}}
                                                                  />)
        }
    </RoutineSwimlaneContainer>)
};

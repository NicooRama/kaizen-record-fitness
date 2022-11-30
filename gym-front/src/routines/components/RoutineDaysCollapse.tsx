/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {Button, Collapse, Text} from "@consus/react-ui-v2";
import { Routine } from '../routine.interface';
import {RoutineDays} from "./RoutineDays";
import {useHistory} from "react-router-dom";
import {isMiddleClick} from "../../shared/lib/@consus/js-utils/EventUtils";

const Container = styled.div`
  border: ${({theme}: any) => theme.border};
  border-radius: ${({theme}: any) => theme.borderRadius}px;
  padding: ${({theme}: any) => theme.spacing.sm}px;
  display: flex;
  flex-direction: column;
  gap: ${({theme}: any) => theme.spacing.xxs}px;
`

const RoutineTitle = styled.div`
  display: flex;
  flex-direction: column;
  & > div {
    display: flex;
    align-items: baseline;
    gap: ${({theme}: any) => theme.spacing.xxs}px;
  }
  
  button {
    width: fit-content;
    display: flex;
  }
`

const DetailsButton = styled(Button)`
  border-radius: 16px;
  padding: ${({theme}: any) => theme.spacing.xxs}px ${({theme}: any) => theme.spacing.xs}px;
  font-size: ${({theme}: any) => theme.font.size.xxs}px;
  line-height: ${({theme}: any) => theme.font.size.xxs}px;
`

const StyledRoutineDays = styled(RoutineDays)`
  padding-top: ${({theme}: any) => theme.spacing.xs}px;
`

interface Props {
    routine: Routine;
    className?: string;
}

export const RoutineDaysCollapse = ({routine, className = ''}: Props) => {
    const history = useHistory();
    const viewRoutineDetails = (e: any) => {
        e.stopPropagation();
        const url = `/rutinas/${routine._id}/detalle`;
        if(isMiddleClick(e)) {
            window.open(url,'_blank');
            return
        }
        history.push(url);
    }

    return (<Container className={className}>
        <Collapse title={() => <RoutineTitle>
            <div>
                <Text size={'xs'} weight={'bold'}>Rutina del entrenamiento</Text>
                <DetailsButton variant={'secondary'} onClick={()=> {}} onMouseDown={viewRoutineDetails}>Ver detalle</DetailsButton>
            </div>
            <Text size={'sm'}>{routine.name}</Text>
        </RoutineTitle>} initialOpen={false}>
            <StyledRoutineDays days={routine.days}/>
        </Collapse>
    </Container>)
};

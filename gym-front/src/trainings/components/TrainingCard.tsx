/** @jsxImportSource @emotion/react */
import {Button, Card, CardFooter, Collapse, Description, Divider, mobileMediaQuery, Text} from '@consus/react-ui-v2';
import styled from '@emotion/styled';
import {Training} from '../training.interface';
import {css} from "@emotion/react";
import {RoutineDays} from "../../routines/components/RoutineDays";
import { useHistory } from 'react-router-dom';
import {isMiddleClick} from "../../shared/lib/@consus/js-utils/EventUtils";
import {RoutineDaysCollapse} from "../../routines/components/RoutineDaysCollapse";

const StyledCard = styled(Card)`
  padding: 0;
`

const Container = styled.div`
  display: flex;
  padding: ${({theme}: any) => theme.spacing.md}px;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;

  & > div > p {
    margin: 0;
  }
`

const HeaderContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: row;
  align-items: center;
  padding-bottom: ${({theme}: any) => theme.spacing.xxs}px;

  p {
    cursor: pointer;
  }

  ${mobileMediaQuery} {
    flex-direction: column;
    align-items: self-start;

    & > div {
      margin-left: 0;
    }
  }
`

interface Props {
    training: Training;
    onContinueClick: () => void;
    onRemove: (training: Training) => Promise<void>;
}

export const TrainingCard = ({
                                 training,
                                 onContinueClick,
                                 onRemove
                             }: Props) => {
    return (<StyledCard>
        <Container>
            <HeaderContainer>
                <Text size={'sm'} weight={'semiBold'}>{training.name}</Text>
            </HeaderContainer>
            <RoutineDaysCollapse routine={training.routine} />
        </Container>
        <CardFooter editLink={`/entrenamientos/${training._id}/editar`}
                    actionText={'Continuar'}
                    showActionButton={true}
                    onActionClick={onContinueClick}
                    confirmationRemoveMessage={'¿Estás seguro que querés eliminar el entrenamiento?'}
                    editTitle={"Editar entrenamiento"} removeTitle={"Eliminar entrenamiento"}
                    onClickRemove={async () => await onRemove(training)}/>
    </StyledCard>)
};

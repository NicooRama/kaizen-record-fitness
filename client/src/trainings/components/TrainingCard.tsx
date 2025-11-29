
import {Card, CardFooter, Divider, mobileMediaQuery, Text} from '@consus/react-ui';
import styled from 'styled-components';
import {Training} from '../training.interface';
import {RoutineDaysCollapse} from "../../routines/components/RoutineDaysCollapse";
import {splitDaysInWeeks} from "../training.utils";
import {TrainingWeekDetails} from "./TrainingWeekDetails";

const StyledCard = styled(Card)`
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  padding: 0;
  height: 100%;
`

const Container = styled.div`
  display: flex;
  padding: ${({theme}: any) => theme.spacing.md}px;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
  flex: 1;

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

const WeekDivider = styled(Divider)`
  width: calc(100% + ${({theme}: any) => theme.spacing.md * 2}px);
  margin-left: -${({theme}: any) => theme.spacing.md}px;
`

interface Props {
    training: Training;
    onContinueClick: () => void;
    onRemove: (training: Training) => Promise<void>;
    className?: string;
    showRemove?: boolean;
    lastWeekOpened?: boolean;
    allowWeekDetails?: boolean;
}

export const TrainingCard = ({
                                 training,
                                 onContinueClick,
                                 onRemove,
                                 className = '',
                                 showRemove = true,
                                 lastWeekOpened = true,
                                 allowWeekDetails = true,
                             }: Props) => {
    const weeks = splitDaysInWeeks(training);

    return (<StyledCard className={className}>
        <Container>
            <HeaderContainer>
                <Text size={'sm'} weight={'semiBold'}>{training.name}</Text>
            </HeaderContainer>
            <RoutineDaysCollapse routine={training.routine}/>
            {
                weeks.map((week: any, weekIndex: number) => (
                    <>
                        <WeekDivider/>
                        <TrainingWeekDetails week={week} number={weekIndex + 1}
                                             allowWeekDetails={allowWeekDetails}
                                             initialOpen={lastWeekOpened && weekIndex === weeks.length - 1}/>
                        <WeekDivider/>
                    </>
                ))
            }
        </Container>
        <CardFooter editLink={`/entrenamientos/${training._id}/editar`}
                    actionText={'Continuar'}
                    showActionButton={true}
                    showRemoveButton={showRemove}
                    showEditButton={false}
                    onActionClick={onContinueClick}
                    confirmationRemoveMessage={'¿Estás seguro que querés eliminar el entrenamiento?'}
                    editTitle={"Editar entrenamiento"} removeTitle={"Eliminar entrenamiento"}
                    onClickRemove={async () => await onRemove(training)}/>
    </StyledCard>)
};

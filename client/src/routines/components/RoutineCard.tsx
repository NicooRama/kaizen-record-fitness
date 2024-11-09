
import {ActiveIndicator, Card, CardFooter, Description, IconButton, mobileMediaQuery, Text} from '@consus/react-ui';
import styled from 'styled-components';
import {Routine} from '../routine.interface';
import {renderType} from "../routine.utils";
import {SecondaryTag} from "../../exercises/components/SecondaryTag";
import {MainTag} from "../../exercises/components/MainTag";
import {css} from "styled-components";
import {PrincipalDivider} from "./details/PrincipalDivider";
import {RoutineDays} from "./RoutineDays";
import {faCopy} from "@fortawesome/free-regular-svg-icons";

const StyledCard = styled(Card)`
  padding: 0;
  display: flex;
  flex-direction: column;
`

const StyledActiveIndicator = styled(ActiveIndicator)`
  position: absolute;
  margin: 0;
  height: calc(100% + ${({theme}: any) => theme.spacing.lg}px);
  left: -${({theme}: any) => theme.spacing.md}px;
  top: -${({theme}: any) => theme.spacing.md}px;
`

const Container = styled.div<{clickeable: boolean}>`
  overflow-y: auto;
  overflow-x: hidden;
  position: relative;

  display: flex;
  padding: ${({theme}: any) => theme.spacing.md}px;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;

  & > div > p {
    margin: 0;
  }
  
    ${({ clickeable }) =>
        clickeable &&
        css`
          cursor: pointer;
        `}
  
`

const Tags = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  margin-left: auto;

  button {
    padding: ${({theme}: any) => theme.spacing.xxs}px;
  }
`

const HeaderContainer = styled.div`
  position: relative;
  display: flex;
`

const HeaderContent = styled.div`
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
    routine: Routine;
    onDetailsClick: () => void;
    onCopyClick: () => void;
    onBodyClick?: () => void;
    onRemove: (routine: Routine) => Promise<void>;
    showControlButtons?: boolean;
    className?: string;
    active?: boolean,
}

export const RoutineCard = ({
                                active = false,
                                routine,
                                onDetailsClick,
                                onBodyClick,
                                onCopyClick,
                                showControlButtons = true,
                                onRemove,
                                className = '',
                            }: Props) => {
    return (<StyledCard className={`routine-card ${className}`}>
        <Container onClick={!!onBodyClick ? onBodyClick : undefined} clickeable={!!onBodyClick}>
            <HeaderContainer>
                <StyledActiveIndicator active={active}/>
                <HeaderContent>
                    <Text size={'sm'} weight={'semiBold'}>{routine.name}</Text>
                    <Tags>
                        {
                            routine.goal && <MainTag>
                                {routine.goal}
                            </MainTag>
                        }
                        <SecondaryTag>
                            {renderType(routine.type)}
                        </SecondaryTag>
                    </Tags>
                </HeaderContent>
            </HeaderContainer>
            <PrincipalDivider/>
            {
                routine.description && <Description content={routine.description}/>
            }
            <RoutineDays days={routine.days} />
        </Container>
        <CardFooter editLink={`/rutinas/${routine._id}/editar`}
                    actionText={'Ver detalle'}
                    showActionButton={true}
                    showRemoveButton={showControlButtons}
                    onActionClick={onDetailsClick}
                    confirmationRemoveMessage={'¿Estás seguro que querés eliminar la rutina?'}
                    editTitle={"Editar rutina"} removeTitle={"Eliminar rutina"}
                    onClickRemove={async () => await onRemove(routine)}>
            <IconButton
                circle
                color="info.normal"
                icon={faCopy}
                onClick={onCopyClick}
                variant="secondary"
                title={'Copiar'}
                className={'remove-button'}
            />
        </CardFooter>
    </StyledCard>)
};

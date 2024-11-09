
import styled from 'styled-components';
import {EntityListCard, Text} from "@consus/react-ui";
import {EntityCardsList} from "../../shared/components/apiList.layout";
import {Routine} from "../routine.interface";
import {EmptyMessage} from "../../shared/components/EmptyMessage";
import {MainTag} from "../../exercises/components/MainTag";
import {SecondaryTag} from "../../exercises/components/SecondaryTag";
import {renderType} from "../routine.utils";

const Tags = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  align-items: center;

  button {
    padding: ${({theme}: any) => theme.spacing.xxs}px;
  }
`

const EntityListCardContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

interface Props {
    routines: Routine[];
    selectedRoutine: Routine | null;
    onRoutineClick: (routine: Routine) => void;
    onRemoveRoutineClick?: (routine: Routine) => Promise<void>;
}

export const RoutineList = ({
    routines,
    selectedRoutine,
    onRoutineClick,
    onRemoveRoutineClick,
                            }: Props) => {
    return (<EntityCardsList items={routines}
                             paginated={true}
                             paginationProps={{
                                 hideOnSinglePage: true,
                                 pageSize: 7,
                             }}
                             render={((routine: Routine, active: boolean) => (
                                 <EntityListCard key={routine.name}
                                                 active={routine._id === selectedRoutine?._id}
                                                 confirmationRemoveMessage={'¿Estas seguro que querés eliminar la rutina?'}
                                                 onClickRemove={() => !!onRemoveRoutineClick && onRemoveRoutineClick(routine)}
                                 >
                                     <EntityListCardContainer>
                                         <Text size={'sm'} weight={'semiBold'}>{routine.name}</Text>
                                         <Tags>
                                             {routine.goal && <MainTag>
                                                 {routine.goal}
                                             </MainTag>}
                                             <SecondaryTag>
                                                 {renderType(routine.type)}
                                             </SecondaryTag>
                                         </Tags>
                                     </EntityListCardContainer>
                                 </EntityListCard>
                             )) as any}
                             emptyMessage={<EmptyMessage message={'Los rutinas que vayas creando se mostraran aquí'} />}
                             onClick={onRoutineClick}
    >
    </EntityCardsList>)
};

/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {EntityListCard, Text} from "@consus/react-ui-v2";
import {EntityCardsList} from "../../shared/components/apiList.layout";
import {Running} from "../running.interface";
import {EmptyMessage} from "../../shared/components/EmptyMessage";
import {MyDateUtils} from "@consus/js-utils";
import {RunningUtils} from "../running.utils";

const EntityListCardContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

interface Props {
    runnings: Running[];
    selectedRunning: Running | null;
    onRunningClick: (running: Running) => void;
    onRemoveRunningClick?: (running: Running) => Promise<void>;
}

const AssetRow = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xxs}px;
  flex-direction: row;
  align-items: baseline;
`

export const RunningList = ({
                                runnings,
                                selectedRunning,
                                onRunningClick,
                                onRemoveRunningClick,
                            }: Props) => {
    return (<EntityCardsList items={runnings}
                             paginated={true}
                             paginationProps={{
                                 hideOnSinglePage: true,
                                 pageSize: 7,
                             }}
                             render={((running: Running, active: boolean) => (
                                 <EntityListCard key={running._id}
                                                 active={running._id === selectedRunning?._id}
                                                 confirmationRemoveMessage={'¿Estas seguro que querés eliminar la corrida?'}
                                                 onClickRemove={() => !!onRemoveRunningClick && onRemoveRunningClick(running)}
                                 >
                                     <EntityListCardContainer>
                                         <AssetRow>
                                             <Text size={'sm'} weight={'semiBold'}>{running.distance} km</Text>
                                             <Text size={'sm'} weight={'semiBold'}
                                                   color={'fade'}>({RunningUtils.secondsToDuration(running.duration)})</Text>
                                         </AssetRow>
                                         <AssetRow>
                                             <Text size={'xs'}>Velocidad media:</Text>
                                             <Text size={'sm'}
                                                   weight={'semiBold'}>{RunningUtils.secondsToRate(running.rate)}</Text>
                                             <Text size={'xs'}>/km</Text>
                                         </AssetRow>
                                         <Text color={'fade'} size={'xs'} className={'weighing-date'}>
                                             {MyDateUtils.toArgFormat(new Date(running.date))}
                                         </Text>
                                     </EntityListCardContainer>
                                 </EntityListCard>
                             )) as any}
                             emptyMessage={<EmptyMessage message={'Los corrida que vayas creando se mostraran aquí'}/>}
                             onClick={onRunningClick}
    >
    </EntityCardsList>)
};

/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {EntityListCard, Text} from "@consus/react-ui-v2";
import {EntityCardsList} from "../../shared/components/apiList.layout";
import {Training} from "../training.interface";
import {EmptyMessage} from "../../shared/components/EmptyMessage";

const EntityListCardContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

interface Props {
    trainings: Training[];
    selectedTraining: Training | null;
    onTrainingClick: (training: Training) => void;
    onRemoveTrainingClick?: (training: Training) => Promise<void>;
}

export const TrainingList = ({
    trainings,
    selectedTraining,
    onTrainingClick,
    onRemoveTrainingClick,
                            }: Props) => {
    return (<EntityCardsList items={trainings}
                             paginated={true}
                             paginationProps={{
                                 hideOnSinglePage: true,
                                 pageSize: 7,
                             }}
                             render={((training: Training, active: boolean) => (
                                 <EntityListCard key={training.name}
                                                 active={training._id === selectedTraining?._id}
                                                 confirmationRemoveMessage={'¿Estas seguro que querés eliminar el entrenamiento?'}
                                                 onClickRemove={() => !!onRemoveTrainingClick && onRemoveTrainingClick(training)}
                                 >
                                     <EntityListCardContainer>
                                         <Text size={'sm'} weight={'semiBold'}>{training.name}</Text>
                                     </EntityListCardContainer>
                                 </EntityListCard>
                             )) as any}
                             emptyMessage={<EmptyMessage message={'Los entrenamientos que vayas creando se mostraran aquí'} />}
                             onClick={onTrainingClick}
    >
    </EntityCardsList>)
};

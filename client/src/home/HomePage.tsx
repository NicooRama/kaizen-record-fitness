

import { Container, SkeletonCard, SkeletonLoader, Text, GridContainer } from "@consus/react-ui";
import styled from "styled-components";
import { TrainingCard } from "../trainings/components/TrainingCard";
import { useTrainings } from "../trainings/training.hooks";
import { NewItemButtonCard } from "../shared/lib/@consus/react-ui/NewItemButtonCard";
import { useHistory } from "react-router-dom";

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }: any) => theme.spacing.sm}px;
`

const NewTrainingCard = styled(NewItemButtonCard)`
  min-height: 250px;
`

const StyledTrainingCard = styled(TrainingCard)`
  width: 100%;
`

export const HomePage = () => {
    const [trainings, loading] = useTrainings();
    const history = useHistory();

    const lastTrainings = trainings.slice(0, 3);

    return (<Container>
        <Content>
            <Text size={'lg'} weight={'semiBold'}>Continuar entrenamiento</Text>
            <SkeletonLoader loading={loading} skeleton={<SkeletonCard height={'400px'} />}>
                {
                    <GridContainer columns={2}>
                        {
                            lastTrainings.map((training) => (
                                <StyledTrainingCard training={training}
                                    onContinueClick={() => {
                                        history.push(`/entrenamientos/${training._id}/seguimiento`);
                                    }}
                                    onRemove={async (training) => {
                                    }}
                                    showRemove={false}
                                    lastWeekOpened={false}
                                    allowWeekDetails={false}
                                />
                            ))
                        }
                        <NewTrainingCard title={'Comenzar nuevo entrenamiento'}
                            onClick={() => history.push('/entrenamientos/nuevo')} />
                    </GridContainer>
                }
            </SkeletonLoader>
        </Content>
    </Container>)
};

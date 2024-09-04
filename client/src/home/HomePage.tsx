

import {Container, SkeletonCard, SkeletonLoader, Text} from "@consus/react-ui";
import styled from "styled-components";
import {TrainingCard} from "../trainings/components/TrainingCard";
import {useTrainings} from "../trainings/training.hooks";
import {NewItemButtonCard} from "../shared/lib/@consus/react-ui/NewItemButtonCard";
import {useHistory} from "react-router-dom";

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({theme}: any) => theme.spacing.sm}px;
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

    return (<Container>
        <Content>
            <Text size={'sm'} weight={'semiBold'}>Continuar entrenamiento</Text>
            <SkeletonLoader loading={loading} skeleton={<SkeletonCard height={'400px'}/>}>
                {
                    trainings.length > 0 ?
                        <Content>
                            <StyledTrainingCard training={[...trainings].pop()}
                                                onContinueClick={() => {
                                                    history.push(`/entrenamientos/${[...trainings].pop()._id}/seguimiento`);
                                                }}
                                                onRemove={async (training) => {
                                                }}
                                                showRemove={false}
                                                lastWeekOpened={false}
                            />
                            <NewItemButtonCard title={'Comenzar nuevo entrenamiento'}
                                               onClick={() => history.push('/entrenamientos/nuevo')}/>
                        </Content>
                        : <NewTrainingCard title={'Aun no empezaste ningun entrenamiento, comenza uno haciendo click'}
                                           onClick={() => history.push('/entrenamientos/nuevo')}/>
                }
            </SkeletonLoader>
        </Content>
    </Container>)
};

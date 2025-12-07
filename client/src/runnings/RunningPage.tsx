
import {useRemoveRunning, useRunnings, useSelectedRunning} from "./running.hooks";
import {Running} from "./running.interface";
import {Card, Container, GridContainer, SkeletonLoader} from '@consus/react-ui';
import {ApiPageContainer, EntityDetails} from '../shared/components/apiList.layout';
import {useParams} from "react-router-dom";
import {history} from "../shared/history";
import {RunningList} from "./components/RunningList";
import styled from "styled-components";
import {RunningDurationGraph} from "./components/graphs/RunningDurationGraph";
import {RunningRateGraph} from "./components/graphs/RunningRateGraph";
import {RunningDistanceGraph} from "./components/graphs/RunningDistanceGraph";
import {PageTitle} from "../shared/lib/@consus/react-ui/GridData/PageTitle/PageTitle";

const GraphsContainer = styled(EntityDetails)`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.md}px;
  flex-direction: column;
`

const StyledApiPageContainer = styled(ApiPageContainer)`
  grid-template-columns: 290px 1fr;
`

export const RunningPage = () => {
    const params = useParams<{ id: string }>();
    const [runnings, loading] = useRunnings();
    const [selectedRunning, loadingRunning] = useSelectedRunning(params.id);
    const [removeRunning] = useRemoveRunning();

    const selectRunning = (running: Running) => {
        history.push(`/corridas/${running._id}`)
    };

    const handleRemoveRunning = async (running: Running) => {
        await removeRunning(running._id as string);
        history.push(`/corridas`)
    }
    return (<Container>
        <GridContainer gap={'lg'}>
            <PageTitle>Corridas</PageTitle>
            <StyledApiPageContainer>
                <SkeletonLoader loading={loading} skeleton={<div></div>}>
                    <RunningList runnings={runnings}
                                 onRunningClick={selectRunning}
                                 selectedRunning={selectedRunning}
                                 onRemoveRunningClick={handleRemoveRunning}
                    />
                </SkeletonLoader>
                <SkeletonLoader loading={loadingRunning} skeleton={<div/>}>
                    <GraphsContainer>
                        <Card>
                            <RunningDurationGraph runnings={runnings}/>
                        </Card>
                        <Card>
                            <RunningRateGraph runnings={runnings}/>
                        </Card>
                        <Card>
                            <RunningDistanceGraph runnings={runnings}/>
                        </Card>
                    </GraphsContainer>
                </SkeletonLoader>
            </StyledApiPageContainer>
        </GridContainer>
    </Container>)
};

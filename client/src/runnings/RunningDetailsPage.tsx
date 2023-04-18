/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {useParams} from "react-router-dom";
import {useSelectedRunning} from "./running.hooks";
import {Container} from "@consus/react-ui-v2";

const Content = styled.div`
    
`

export const RunningDetailsPage = () => {
    const {id} = useParams<{ id: string }>();
    const [running] = useSelectedRunning(id);

    if (!running) return <div></div>;

    return (<Container>
        <Content>
        </Content>
    </Container>)
};

/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {useParams} from "react-router-dom";
import {useSelectedTraining} from "./training.hooks";
import {Container} from "@consus/react-ui-v2";

const Content = styled.div`
    
`

export const TrainingDetailsPage = () => {
    const {id} = useParams<{ id: string }>();
    const [training] = useSelectedTraining(id);

    if (!training) return <div></div>;

    return (<Container>
        <Content>

        </Content>
    </Container>)
};

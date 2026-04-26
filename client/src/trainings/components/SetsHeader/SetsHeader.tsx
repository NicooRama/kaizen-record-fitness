import styled from "styled-components";
import {Text} from "@consus/react-ui";

const SetsHeaderGrid = styled.div`
    display: grid;
    grid-template-columns: 30px 1fr 1fr 1fr 1fr 30px;
    gap: ${({theme}: any) => theme.spacing.xxs}px;
    align-items: center;
`;

export const SetsHeader = () => (
    <SetsHeaderGrid>
        <Text size={'xxs'} color={'fade'} center>SET</Text>
        <Text size={'xxs'} color={'fade'} center>ANT.</Text>
        <Text size={'xxs'} color={'fade'} center>OBJ.</Text>
        <Text size={'xxs'} color={'fade'} center>REPS</Text>
        <Text size={'xxs'} color={'fade'} center>KG</Text>
        <div/>
    </SetsHeaderGrid>
);

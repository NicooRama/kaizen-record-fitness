/** @jsxImportSource @emotion/react */
import {Card, Text} from '@consus/react-ui-v2';
import styled from '@emotion/styled';
import {PerformedSet} from "../../training.interface";
import {PerformedSetCard} from "./PerformedSetCard";

const Container = styled.div`
  display: flex;
  align-items: center;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-wrap: wrap;
`



interface Props {
    className?: string;
    sets: PerformedSet[];
}



export const PerformedSets = ({
                                  sets,
                                  className = '',
                              }: Props) => {
    return (<Container className={className}>
        {sets.map((set, i) => (
            <PerformedSetCard performedSet={set} key={`performed-set-${i}`} />
        ))}
    </Container>)
};

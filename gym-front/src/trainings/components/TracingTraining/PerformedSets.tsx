/** @jsxImportSource @emotion/react */
import {Card, Text} from '@consus/react-ui-v2';
import styled from '@emotion/styled';
import {PerformedSet} from "../../training.interface";

const Container = styled.div`
  display: flex;
  align-items: center;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-wrap: wrap;
`

const PerformedSetContainer = styled(Card)`
  box-shadow: none;
  padding: ${({theme}: any) => theme.spacing.xs}px;
  min-width: 50px;
  text-align: center;
`

interface Props {
    className?: string;
    sets: PerformedSet[];
}

const setDisplay = (set: PerformedSet) => {
    if(set.value && set.weight) {
        return `${set.value} de ${set.weight}`
    }
    if(set.value) return set.value;
    return '-';
}

export const PerformedSets = ({
                                  sets,
                                  className = '',
                              }: Props) => {
    return (<Container className={className}>
        {sets.map((set) => (
            <PerformedSetContainer>
                <Text size={'xs'}>{setDisplay(set)}</Text>
            </PerformedSetContainer>
        ))}
    </Container>)
};

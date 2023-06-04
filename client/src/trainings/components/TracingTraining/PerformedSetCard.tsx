/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {Card, Text} from "@consus/react-ui-v2";
import {PerformedSet} from "../../training.interface";

const Container = styled(Card)`
  box-shadow: none;
  padding: ${({theme}: any) => theme.spacing.xs}px;
  min-width: 50px;
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xxs}px;
  justify-content: center;
  align-items: center;
`

interface Props {
    performedSet: PerformedSet;
    [props: string]: any;
    highlightWeight?: boolean;
    highlightValue?: boolean;
}

export const PerformedSetCard = ({performedSet, highlightWeight = false, highlightValue = false, ...props}: Props) => {
    const hasValueAndWeight = performedSet.value && performedSet.weight;
    const hasOnlyValue = performedSet.value;
    const isEmpty = !hasValueAndWeight && !hasOnlyValue;

    if(isEmpty) {
        return <Container {...props}>
            <Text size={'xs'}>-</Text>
        </Container>
    }

    return (<Container {...props}>
        {
            !isEmpty && <Text size={highlightValue ? 'sm' : 'xs'} weight={highlightValue ? 'semiBold' : undefined}>{performedSet.value}</Text>
        }
        { hasValueAndWeight && <Text size={'xs'}>de</Text>}
        { hasValueAndWeight && <Text size={highlightWeight ? 'sm' : 'xs'} weight={highlightWeight ? 'semiBold' : undefined}>{performedSet.weight}</Text>}
    </Container>)
};

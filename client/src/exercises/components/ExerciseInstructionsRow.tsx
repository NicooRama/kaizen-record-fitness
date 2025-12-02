
import styled from 'styled-components';
import {Card, Text} from "@consus/react-ui";

const Container = styled(Card)`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
  height: 100%;
  box-sizing: border-box;
`

interface Props {
    title: string;
    children: any;
    emptyText?: string;
    showEmpty?: boolean;
    className?: string;
}

export const ExerciseInstructionsRow = ({
                                            title,
    emptyText = 'Sin especificar',
    children,
    showEmpty,
    className = '',
}: Props) => {
    return (<Container className={className}>
        <Text size={'sm'} weight={'bold'}>{title}</Text>
        {!!children && !showEmpty ? children : <Text size={'sm'} color={'fade'}>{emptyText}</Text>}
    </Container>)
};

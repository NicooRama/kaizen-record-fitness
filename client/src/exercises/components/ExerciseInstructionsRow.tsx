
import styled from 'styled-components';
import {Card, Text} from "@consus/react-ui";

const Container = styled(Card)`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

interface Props {
    title: string;
    children: any;
    emptyText?: string;
    showEmpty?: boolean;
}

export const ExerciseInstructionsRow = ({
                                            title,
    emptyText = 'No especificado',
    children,
    showEmpty,
}: Props) => {
    return (<Container>
        <Text size={'sm'} weight={'semiBold'}>{title}</Text>
        {!!children && !showEmpty ? children : <Text size={'sm'} color={'fade'}>{emptyText}</Text>}
    </Container>)
};

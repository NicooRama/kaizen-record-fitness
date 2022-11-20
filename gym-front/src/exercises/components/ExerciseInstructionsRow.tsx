/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {Card, Text} from "@consus/react-ui-v2";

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
    console.log(children)
    return (<Container>
        <Text size={'sm'} weight={'semiBold'}>{title}</Text>
        {!!children && !showEmpty ? children : <Text size={'sm'} color={'fade'}>{emptyText}</Text>}
    </Container>)
};

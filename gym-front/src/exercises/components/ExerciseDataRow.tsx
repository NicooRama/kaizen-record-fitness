/** @jsxImportSource @emotion/react */
import {mobileMediaQuery, Text} from '@consus/react-ui-v2';
import styled from '@emotion/styled';

const Container = styled.div`
  display: flex;
  align-items: baseline;
  gap: ${({theme}: any) => theme.spacing.xs}px;

  ${mobileMediaQuery} {
    flex-direction: column;
  }

  p {
    flex-shrink: 0;
  }
`

interface Props {
    title: string;
    children: any;
    emptyText?: string;
    showEmpty?: boolean;
}

export const ExerciseDataRow = ({
    title,
                                    emptyText = 'No especificado',
                                    children,
                                    showEmpty,
                                }: Props) => {
    return (<Container>
        <Text size={'sm'}>{title}</Text>
        {!!children && !showEmpty ? children : <Text size={'sm'} color={'fade'}>{emptyText}</Text>}
    </Container>)
};

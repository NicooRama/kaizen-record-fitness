/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {Text} from '@consus/react-ui-v2';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({theme}: any) => theme.spacing.xxs};
`

interface Props {
    children: any;
    title: string;
    emptyMessage?: string;
}

export const DetailsSection = ({
                                   children,
                                   title,
                                   emptyMessage = 'No especificado',
                               }: Props) => {
    return (<Container>
        <Text weight={'semiBold'} size="sm" className="title">{title}</Text>
        {children}
        {
            !children && <Text size="md" color={'fade'}>{emptyMessage}</Text>
        }
    </Container>)
};

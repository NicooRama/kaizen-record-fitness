/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {SkeletonCard, SkeletonPagination} from "@consus/react-ui-v2";

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({theme}: any) => theme.spacing.sm}px;
`

interface Props {
    quantity?: number;
    cardHeight?: string;
}

export const CardListSkeleton = ({
                                     quantity = 7,
                                     cardHeight = '100px',
                                 }: Props) => {
    return (<Container>
        {
            Array.from(Array(quantity).keys()).map((index: number) => <SkeletonCard height={cardHeight}
                                                                                    key={`card${index}`}/>)
        }
        <SkeletonPagination />
    </Container>)
};

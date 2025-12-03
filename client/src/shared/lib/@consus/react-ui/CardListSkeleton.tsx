
import styled from 'styled-components';
import { SkeletonCard, SkeletonPagination } from "@consus/react-ui";

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({ theme }: any) => theme.spacing.sm}px;
`

const StyledSkeletonCard = styled(SkeletonCard)<{ minHeight?: string }>`
    /* box-sizing: border-box; */
    min-height: ${({ minHeight }) => minHeight || '54px'};
`;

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
            Array.from(Array(quantity).keys()).map((index: number) => <StyledSkeletonCard height={cardHeight}
                key={`card${index}`} />)
        }
        <SkeletonPagination />
    </Container>)
};

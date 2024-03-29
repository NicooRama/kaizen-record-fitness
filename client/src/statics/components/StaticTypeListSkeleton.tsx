import styled from "styled-components";
import {SkeletonCardList} from "@consus/react-ui";
import {SkeletonPagination} from "@consus/react-ui";
import { entityCardsListStyles } from "../../shared/components/apiList.layout";



const Container = styled.div`
    display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({theme}: any) => theme.spacing.sm}px;
  ${entityCardsListStyles}
`

export const StaticTypeListSkeleton = () => {
    return (<Container>
        <SkeletonCardList quantity={7} cardHeight={'88px'}/>
        <SkeletonPagination />
    </Container>)
};

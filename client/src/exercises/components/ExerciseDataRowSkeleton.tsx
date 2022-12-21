/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {mobileMediaQuery, SkeletonLabel} from "@consus/react-ui-v2";

const Container = styled.div`
  display: flex;
  align-items: center;
  gap: ${({theme}: any) => theme.spacing.xs}px;

  ${mobileMediaQuery} {
    flex-direction: column;
  }
`

interface Props {
    children: any;
}

export const ExerciseDataRowSkeleton = ({children}: Props) => {
    return (<Container>
        <SkeletonLabel />
        {children}
    </Container>)
};

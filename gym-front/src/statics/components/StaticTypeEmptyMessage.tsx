/** @jsxImportSource @emotion/react */
import {Card, mobileMediaQuery, Text} from '@consus/react-ui-v2';

import styled from "@emotion/styled";

const StyledCard = styled(Card)`
  width: fill-available;
  min-height: 310px;
  display: flex;
  place-items: center;
  place-content: center;
  
  p {
    text-align: center;
  }
  
  ${mobileMediaQuery} {
    min-height: initial;
  }
`

export const StaticTypeEmptyMessage = () => {
    return (<StyledCard>
        <Text size={'md'} weight={'semiBold'} color={'fade'}>
            Los tipos de estáticos que vayas creando se mostraran aquí
        </Text>
    </StyledCard>)
};

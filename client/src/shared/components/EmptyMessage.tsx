
import {Card, mobileMediaQuery, Text} from '@consus/react-ui';

import styled from "styled-components";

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

interface Props {
    message: string;
}

export const EmptyMessage = ({message}: Props) => {
    return (<StyledCard>
        <Text size={'md'} weight={'semiBold'} color={'fade'}>
            {message}
        </Text>
    </StyledCard>)
};

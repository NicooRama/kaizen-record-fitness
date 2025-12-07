
import {Card, Text} from '@consus/react-ui';
import styled from 'styled-components';
import {PerformedSet} from "../../training.interface";
import {PerformedSetCard} from "./PerformedSetCard";
import {css} from 'styled-components';

const Container = styled.div<{display?: string}>`
  display: flex;
  align-items: center;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-wrap: wrap;

  ${({display}) =>
          display === 'grid' && css`
            display: grid;
            grid-template-columns: repeat(auto-fill, 85px);
          `
  }
`



interface Props {
    className?: string;
    sets: PerformedSet[];
    display?: string;
}



export const PerformedSets = ({
                                  sets,
                                  className = '',
                                  display
                              }: Props) => {
    return (<Container className={className} display={display}>
        {sets.map((set, i) => (
            <PerformedSetCard performedSet={set} key={`performed-set-${i}`} />
        ))}
    </Container>)
};

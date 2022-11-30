/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import { TrainingDay } from '../../training.interface';
import {DayHeader} from "../../../routines/components/details/DayHeader";
import {Text} from '@consus/react-ui-v2';

const Container = styled.div`
  display: flex;
  align-items: center;
`

interface Props {
    day: TrainingDay;
    index: number;
}

export const TrainingDayHeader = ({
    day, index
                                  }: Props) => {
    return (<Container>
        <DayHeader day={day} index={index} />
        <Text size={'sm'}>{day.date}</Text>
    </Container>)
};

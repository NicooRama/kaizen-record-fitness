import styled from "@emotion/styled";
import {Text} from "@consus/react-ui-v2";
import {renderDaySerieType} from "../../routine.utils";
import {RoutineDay} from "../../routine.interface";

export const Container = styled.div`
  display: flex;
  align-items: center;
  gap: ${({theme}: any) => theme.spacing.xxs}px;
`

interface Props {
    day: RoutineDay,
    index: number,
    children?: any
}

export const DayHeader = ({day, index, children}: Props) => (
    <Container>
        <Text size={'xs'} weight={'bold'}>Día {index + 1}</Text>
        <Text size={'xs'} color={'fade'}>
            ({renderDaySerieType(day)})
        </Text>
        {!!children && children}
    </Container>
)

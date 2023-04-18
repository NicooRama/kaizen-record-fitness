/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {useTheme} from "@emotion/react";
import {ConsusTheme, Text} from "@consus/react-ui-v2";
import {multiplesOf5, roundToNext5, roundToPrev5} from "@consus/js-utils";
import {CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis} from "recharts";

const Container = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-direction: column;
`

interface Props {
    values: number[];
    data: any[];
    valueKey: string;
    valueDisplayFunc: any;
    valueLabel: string;
}

export const RunningGraph = ({values, data, valueKey, valueDisplayFunc, valueLabel}: Props) => {
    const theme = useTheme() as ConsusTheme;

    const domainMargin = 5;
    let minValue = roundToPrev5(Math.min(...values) - domainMargin);
    minValue = minValue >= 0 ? minValue : 0;
    const maxValue = roundToNext5(Math.max(...values) + domainMargin);
    const ticks = multiplesOf5(minValue, maxValue);


    return (<Container>
        <Text size={'sm'} weight={'semiBold'}>{valueLabel}</Text>
        <ResponsiveContainer width={'100%'} height={250}>
            <LineChart
                data={data}
                margin={{
                    top: 8,
                    right: 8,
                }}
            >
                <CartesianGrid strokeDasharray="5 5" />
                <XAxis dataKey="date" tickMargin={theme.spacing.sm}/>
                <YAxis dataKey={valueKey} tickMargin={theme.spacing.xs}
                       domain={[minValue, maxValue]}
                       ticks={ticks}
                       tickCount={ticks.length}
                       tickFormatter = {valueDisplayFunc}
                       scale={'time'}
                       width={75}
                />
                <Tooltip formatter={valueDisplayFunc} separator={': '}/>
                <Line type="monotone" dataKey={valueKey} name={valueLabel} stroke={theme.colors.primary.darken} activeDot={{ r: 8 }} />
            </LineChart>
        </ResponsiveContainer>
    </Container>)
};

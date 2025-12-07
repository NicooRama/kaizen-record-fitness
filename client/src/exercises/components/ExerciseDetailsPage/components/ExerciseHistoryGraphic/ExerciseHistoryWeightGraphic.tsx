import { Text, ConsusTheme } from '@consus/react-ui';
import styled, { useTheme } from 'styled-components';
import { ResponsiveLine } from '@nivo/line';
import { ExerciseHistoryGraphicTooltip } from './ExerciseHistoryWeightGraphicTooltip';

const GraphicContainer = styled.div`
    height: auto;
    min-height: 400px;
`

interface ExerciseHistoryGraphicProps {
    historyData: any[];
    axisTitle: string;
}

export const ExerciseHistoryGraphic = ({ historyData, axisTitle }: ExerciseHistoryGraphicProps) => {
    const theme = useTheme() as ConsusTheme;

    return (
        <GraphicContainer>
            <ResponsiveLine
                animate={true}
                curve="monotoneX"
                enableSlices="x"
                enableTouchCrosshair={true}
                colors={[theme.colors.primary.normal]}
                margin={{
                    bottom: 40,
                    left: 50,
                    right: 20,
                    top: 20
                }}
                data={historyData}
                legends={[]}
                axisBottom={{
                    legend: 'Fecha',
                    legendOffset: 35,
                    legendPosition: 'middle'
                }}
                axisLeft={{
                    legend: axisTitle,
                    legendOffset: -40,
                    legendPosition: 'middle'
                }}
                enableArea
                enablePointLabel
                theme={{
                    grid: {
                        line: {
                            stroke: 'rgba(200, 200, 200, 0.4)',
                            strokeWidth: 0.5
                        }
                    },
                }}
                sliceTooltip={ExerciseHistoryGraphicTooltip}
            />
        </GraphicContainer>
    );
};

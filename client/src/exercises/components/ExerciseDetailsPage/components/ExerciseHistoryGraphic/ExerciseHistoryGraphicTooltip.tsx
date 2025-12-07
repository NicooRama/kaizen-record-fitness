import { Text, FlexContainer } from '@consus/react-ui';
import styled from 'styled-components';
import moment from 'moment';

const SetTooltip = styled.div`
    background-color: ${({ theme }) => theme.colors.card.background};
    padding: ${({ theme }) => theme.spacing.sm}px;
    border: ${({ theme }) => theme.border};
    border-radius: ${({ theme }) => theme.borderRadius}px;
    box-shadow: ${({ theme }) => theme.boxShadow};
    width: 137px;
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing.xxs}px;
`

interface ExerciseHistoryGraphicTooltipProps {
    slice: any;
}

export const ExerciseHistoryGraphicTooltip = ({ slice }: ExerciseHistoryGraphicTooltipProps) => {
    const point = slice.points[0];
    const metadata = point.data?.metadata;

    if (!metadata) return null;

    const date = !isNaN(new Date(metadata.date) as unknown as number) ? moment(metadata.date).format('YYYY/MM/DD') : undefined;

    return (
        <SetTooltip>
            <Text size='xs' weight='semiBold' color={date ? 'solid' : 'fade'}>
                {date || 'Fecha sin especificar'}
            </Text>
            <FlexContainer direction='column' gap={0}>
                <Text size='xs' as='span'>
                    Peso: <Text weight='semiBold' size='xs' as='span'>{metadata.weight}</Text> kg
                </Text>
                <Text size='xs' as='span'>
                    Reps: <Text weight='semiBold' size='xs' as='span'>{metadata.reps}</Text>
                </Text>
            </FlexContainer>
        </SetTooltip>
    );
};

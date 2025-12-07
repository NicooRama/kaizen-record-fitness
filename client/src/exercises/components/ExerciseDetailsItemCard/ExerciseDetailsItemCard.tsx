import styled from "styled-components";
import {Card, Text, FlexContainer} from '@consus/react-ui';
import React from "react";

const Container = styled.div`
    
`

export interface ExerciseDetailsItemCardProps {
    className?: string;
    title: string | React.ReactNode;
    children: React.ReactNode;
}

export const ExerciseDetailsItemCard = ({
    className = '',
    title,
    children,
}: ExerciseDetailsItemCardProps) => {
    return (
        <Card className={className}>
            <FlexContainer direction='column' gap='sm'>
                <Text size={'sm'} weight={'bold'}>{title}</Text>
                {children}
            </FlexContainer>
        </Card>
    )
}

import styled from "styled-components";
import { ExerciseInstructionsRow } from "../../../ExerciseInstructionsRow";
import { FlexContainer, Text } from '@consus/react-ui';
import { TextCircle } from "../../../../../shared/lib/@consus/react-ui/TextCircle";

export interface ExerciseIntructionsCardProps {
    title: string;
    showEmpty?: boolean;
    items: string[];
    className?: string;
}

export const ExerciseIntructionsCard = ({
    title,
    showEmpty,
    items,
    className = ''
}: ExerciseIntructionsCardProps) => {
    return (
        <ExerciseInstructionsRow title={title}
            showEmpty={showEmpty}
            className={className}
        >
            {
                items.map((item, index) => <FlexContainer key={index} direction='row' gap='xs' align='center'>
                    <TextCircle key={index}>{index + 1}</TextCircle>
                    <Text key={`${index}-item`}>
                        {item}
                    </Text>
                </FlexContainer>)
            }
        </ExerciseInstructionsRow>
    )
}

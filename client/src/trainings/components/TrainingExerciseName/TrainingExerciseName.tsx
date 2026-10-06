import styled from "styled-components";
import {FlexContainer, Text} from "@consus/react-ui";

interface TrainingExerciseNameProps {
    name: string;
    imageSrc?: string;
    superset?: string;
    groupName?: string;
}

const NameContainer = styled(FlexContainer)`
    overflow: hidden;
    min-width: 0;
`;

const ExerciseIcon = styled.img`
    width: 40px;
    height: 40px;
    border-radius: ${({theme}: any) => theme.borderRadius}px;
    object-fit: cover;
    border: 2px solid rgba(255, 255, 255, 0.3);
`;

const EllipsisText = styled(Text)`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const SupersetText = styled(Text)`
    background-color: ${({theme}: any) => theme.colors.primary.lightest};
    width: 22px;
    height: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
`;

export const TrainingExerciseName = ({name, imageSrc, superset, groupName}: TrainingExerciseNameProps) => {
    return (
        <NameContainer>
            {/*{imageSrc && (*/}
            {/*    <ExerciseIcon src={imageSrc} alt={name}/>*/}
            {/*)}*/}
            <FlexContainer direction={'column'} gap={'none'} style={{overflow: 'hidden'}}>
                <FlexContainer direction={'row'} gap={'xs'} align={'center'}>
                    {superset && (
                        <SupersetText size={'sm'} weight={'semiBold'} color={'primary.dark'}>{superset}</SupersetText>
                    )}
                    <EllipsisText size={'md'} weight={'bold'} title={name}>
                        {name}
                    </EllipsisText>
                </FlexContainer>
                {groupName && (
                    <EllipsisText size={'xs'} color={'fade'}>
                        {groupName}
                    </EllipsisText>
                )}
            </FlexContainer>
        </NameContainer>
    );
};

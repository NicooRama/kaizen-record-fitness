/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {useExercise} from "./exercise.hooks";
import {useParams} from "react-router-dom";
import {Container, mobileMediaQuery, Text} from '@consus/react-ui-v2';
import {ExerciseMedia} from "./components/ExerciseMedia";

const StyledContainer = styled(Container)`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.md}px;
  flex-direction: column;
`

const Content = styled.div`
  display: grid;
  grid-template-columns: minmax(150px, 0.5fr) auto;
  gap: ${({theme}: any) => theme.spacing.md}px;
  
  ${mobileMediaQuery} {
    grid-template-columns: 1fr;
  }
`

const StyledExerciseMedia = styled(ExerciseMedia)`
  .slide {
    display: flex;
    place-items: center;
    place-content: center;
  }
`

interface Props {
}

export const ExerciseDetailsPage = ({}: Props) => {
    const {id} = useParams<{ id: string }>();
    const [exercise, isLoading] = useExercise(id);

    return (<StyledContainer>
        {
            exercise && <>
                <Text size={'md'} weight={'semiBold'}>{exercise.name}</Text>
                <Content>
                    <div>
                        <StyledExerciseMedia exercise={exercise}/>
                    </div>
                </Content>
            </>
        }
    </StyledContainer>)
};

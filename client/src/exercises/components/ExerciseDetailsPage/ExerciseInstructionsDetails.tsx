
import styled from 'styled-components';
import {ExerciseInstructionsRow} from "../ExerciseInstructionsRow";
import {SimpleList} from "../../../shared/lib/@consus/react-ui/SimpleList";
import {Exercise} from "../../exercise.interface";
import {Text, FlexContainer} from "@consus/react-ui";

interface Props {
    exercise: Exercise;
}

const TextCircle = styled(Text)`
    border-radius: 100%;
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: ${({theme}: any) => theme.colors.primary.lightest};
    color: ${({theme}: any) => theme.colors.primary.darkest};
`

export const ExerciseInstructionsDetails = ({exercise}: Props) => {
    const shouldDo = exercise?.howTo?.shouldDo || [];
    const shouldNotDo = exercise?.howTo?.shouldDo || [];

    return (<>
        <ExerciseInstructionsRow title={'Pasos'}
                                 showEmpty={exercise.steps.length === 0}
        >
            {/* <SimpleList items={exercise.steps}/> */}
            {
                exercise.steps.map((step, index) => <FlexContainer key={index} direction='row' gap='xs' align='center'>
                    <TextCircle key={index}>{index + 1}</TextCircle>
                    <Text key={`${index}-step`}>
                        {step}
                    </Text>
                </FlexContainer>)
            }
        </ExerciseInstructionsRow>
        <ExerciseInstructionsRow title={'Observaciones'}
                                 showEmpty={exercise.observations.length === 0}
        >
            <SimpleList items={exercise.observations} type={'unordered'}/>
        </ExerciseInstructionsRow>
        <ExerciseInstructionsRow title={'Como hacer el ejercicio'}
                                 showEmpty={shouldDo.length === 0}
        >
            <SimpleList items={shouldDo} type={'unordered'}/>
        </ExerciseInstructionsRow>
        <ExerciseInstructionsRow title={'Errores comunes'}
                                 showEmpty={shouldNotDo.length === 0}
        >
            <SimpleList items={shouldNotDo} type={'unordered'}/>
        </ExerciseInstructionsRow>
    </>)
};

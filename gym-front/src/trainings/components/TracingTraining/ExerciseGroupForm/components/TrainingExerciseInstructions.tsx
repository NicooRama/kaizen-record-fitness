/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {SimpleList} from "../../../../../shared/lib/@consus/react-ui-v2/SimpleList";
import {Divider, mobileMediaQuery, VerticalDivider} from "@consus/react-ui-v2";
import {TrainingExercise} from "../../../../training.interface";
import {ExerciseInstructionsSection} from "./ExerciseInstructionsSection";

const ExerciseInstructionsTable = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  grid-gap: ${({theme}: any) => theme.spacing.xs}px;

  ${mobileMediaQuery} {
    grid-template-columns: 1fr;
  }
`

interface Props {
    trainingExercise: TrainingExercise
}

export const TrainingExerciseInstructions = ({
                                                 trainingExercise
                                             }: Props) => {
    const baseExercise = trainingExercise.base;
    const shouldDo = baseExercise?.howTo?.shouldDo || [];
    const shouldNotDo = baseExercise?.howTo?.shouldDo || [];

    return (<>
        <ExerciseInstructionsSection title={'Pasos'}
                                     showEmpty={baseExercise.steps.length === 0}
        >
            <SimpleList items={baseExercise.steps}/>
        </ExerciseInstructionsSection>
        <Divider/>
        <ExerciseInstructionsSection title={'Observaciones'}
                                     showEmpty={baseExercise.observations.length === 0}
        >
            <SimpleList items={baseExercise.observations} type={'unordered'}/>
        </ExerciseInstructionsSection>
        <Divider/>
        <ExerciseInstructionsTable>
            <ExerciseInstructionsSection title={'Como hacer el ejercicio'}
                                         showEmpty={shouldDo.length === 0}
            >
                <SimpleList items={shouldDo} type={'unordered'}/>
            </ExerciseInstructionsSection>
            <VerticalDivider/>
            <ExerciseInstructionsSection title={'Errores comunes'}
                                         showEmpty={shouldNotDo.length === 0}
            >
                <SimpleList items={shouldNotDo} type={'unordered'}/>
            </ExerciseInstructionsSection>
        </ExerciseInstructionsTable>
    </>)
};

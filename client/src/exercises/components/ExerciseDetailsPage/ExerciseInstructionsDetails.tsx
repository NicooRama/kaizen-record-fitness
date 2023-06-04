/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {ExerciseInstructionsRow} from "../ExerciseInstructionsRow";
import {SimpleList} from "../../../shared/lib/@consus/react-ui-v2/SimpleList";
import {Exercise} from "../../exercise.interface";

interface Props {
    exercise: Exercise;
}

export const ExerciseInstructionsDetails = ({exercise}: Props) => {
    const shouldDo = exercise?.howTo?.shouldDo || [];
    const shouldNotDo = exercise?.howTo?.shouldDo || [];

    return (<>
        <ExerciseInstructionsRow title={'Pasos'}
                                 showEmpty={exercise.steps.length === 0}
        >
            <SimpleList items={exercise.steps}/>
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

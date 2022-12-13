/** @jsxImportSource @emotion/react */
import {Container} from '@consus/react-ui-v2';
import {ExerciseForm} from "./components/ExerciseForm/ExerciseForm";
import {useExercise} from "./exercise.hooks";
import {useParams} from "react-router-dom";

interface Props {
    editMode?: boolean
}

export const ExerciseFormPage = ({editMode = false}: Props) => {
    const {id} = useParams<{ id: string }>();
    const [exercise, isLoading] = useExercise(id);

    return (<Container>
        <ExerciseForm exercise={editMode ? exercise : undefined} editMode={editMode} loading={isLoading} />
    </Container>)
};

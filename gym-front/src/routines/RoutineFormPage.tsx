/** @jsxImportSource @emotion/react */
import {useParams} from "react-router-dom";
import {useRoutine} from "./routine.hooks";
import {RoutineForm} from "./components/RoutineForm/RoutineForm";
import {Container} from '@consus/react-ui-v2';

interface Props {
    editMode?: boolean
}

export const RoutineFormPage = ({editMode = false}: Props) => {
    const {id} = useParams<{id: string}>();
    const [routine, isLoading] = useRoutine(id);

    return (<Container>
        {
            isLoading ? <div></div> :
                <RoutineForm routine={editMode ? routine : undefined} editMode={editMode}/>
        }
    </Container>)
};

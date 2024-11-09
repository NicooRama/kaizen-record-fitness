
import {useParams} from "react-router-dom";
import {useRoutine} from "./routine.hooks";
import {RoutineForm} from "./components/RoutineForm/RoutineForm";
import {Container} from '@consus/react-ui';

export enum FormMode {
    CREATE = 'create',
    COPY = 'copy',
    EDIT = 'edit',
}

interface Props {
    mode?: FormMode;
}

export const RoutineFormPage = ({mode = FormMode.CREATE}: Props) => {
    const {id} = useParams<{ id: string }>();
    const [routine, isLoading] = useRoutine(id);

    return (<Container>
        <RoutineForm routine={mode !== FormMode.CREATE ? routine : undefined} mode={mode} loading={isLoading}/>
    </Container>)
};

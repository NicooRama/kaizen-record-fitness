/** @jsxImportSource @emotion/react */
import {useParams} from "react-router-dom";
import {useSaveTraining, useTraining} from "./training.hooks";
import {TrainingForm} from "./components/TrainingForm/TrainingForm";
import {Container} from '@consus/react-ui-v2';

interface Props {
    editMode?: boolean
}

export const TrainingFormPage = ({editMode = false}: Props) => {
    const {id} = useParams<{id: string}>();
    const [training, isLoading] = useTraining(id);
    const [saveTraining] = useSaveTraining();

    const handleSubmit = async (values: any) => {
        await saveTraining(values);
    }

    return (<Container>
        {
            isLoading ? <div></div> :
                <TrainingForm training={editMode ? training : undefined} editMode={editMode} onSubmit={handleSubmit}/>
        }
    </Container>)
};

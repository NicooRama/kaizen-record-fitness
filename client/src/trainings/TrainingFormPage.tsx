/** @jsxImportSource @emotion/react */
import {useSaveTraining} from "./training.hooks";
import {TrainingForm} from "./components/TrainingForm/TrainingForm";
import {Container} from '@consus/react-ui-v2';

export const TrainingFormPage = () => {
    const [saveTraining] = useSaveTraining();

    const handleSubmit = async (values: any) => {
        await saveTraining(values);
    }

    return (<Container>
        <TrainingForm onSubmit={handleSubmit}/>
    </Container>)
};

/** @jsxImportSource @emotion/react */
import {useSaveRunning} from "./running.hooks";
import {RunningForm} from "./components/RunningForm/RunningForm";
import {Container} from '@consus/react-ui-v2';

export const RunningFormPage = () => {
    const [saveRunning] = useSaveRunning();

    const handleSubmit = async (values: any) => {
        await saveRunning(values);
    }

    return (<Container>
        <RunningForm onSubmit={handleSubmit}/>
    </Container>)
};

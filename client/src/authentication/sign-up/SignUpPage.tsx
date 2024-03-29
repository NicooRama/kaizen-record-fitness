

import { SignUpForm } from "@consus/react-forms";
import { Container } from "@consus/react-ui";
import {signUp} from "../authentication.actions";

export const SignUpPage = () => {
    const onSubmit = async ({username, password}: any) => {
        await signUp(username, password)
    }

    return (<Container>
        <SignUpForm onSubmit={onSubmit} />
    </Container>)
};

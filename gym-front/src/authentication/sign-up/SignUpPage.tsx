/** @jsxImportSource @emotion/react */

import { SignUpForm } from "@consus/react-forms-v2";
import { Container } from "@consus/react-ui-v2";
import {signUp} from "../authentication.actions";

export const SignUpPage = () => {
    const onSubmit = async ({username, password}: any) => {
        await signUp(username, password)
    }

    return (<Container>
        <SignUpForm onSubmit={onSubmit} />
    </Container>)
};

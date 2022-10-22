/** @jsxImportSource @emotion/react */

import { SignInForm } from "@consus/react-forms-v2";
import { Container } from "@consus/react-ui-v2";
import {useLocation} from "react-router-dom";
import {signIn} from "../authentication.actions";

interface Props {
}

export const SignInPage = ({}: Props) => {
    const location = useLocation<any>();
    const { state }: any = location;

    const onSubmit = async ({username, password}: any) => {
        await signIn(username, password, state?.from?.pathname);
    }

    return (<Container>
        <SignInForm onSubmit={onSubmit}/>
    </Container>)
};

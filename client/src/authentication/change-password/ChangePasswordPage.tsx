

import { PasswordForm } from "@consus/react-forms";
import { Container } from "@consus/react-ui";
import { useParams } from "react-router-dom";
import {changePassword} from "../authentication.actions";

export const ChangePasswordPage = () => {
    const params: {email?: string, recoverToken?: string} = useParams();

    const onSubmit = async ({password}: any) => {
        await changePassword(params.email as string, params.recoverToken as string, password)
    }

    return (<Container>
        <PasswordForm onSubmit={onSubmit} />
    </Container>)
};

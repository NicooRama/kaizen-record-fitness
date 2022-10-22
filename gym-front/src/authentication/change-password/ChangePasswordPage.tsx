/** @jsxImportSource @emotion/react */

import { PasswordForm } from "@consus/react-forms-v2";
import { Container } from "@consus/react-ui-v2";
import { useParams } from "react-router-dom";
import {changePassword} from "../authentication.actions";

interface Props {
}

export const ChangePasswordPage = ({}: Props) => {
    const params: {email?: string, recoverToken?: string} = useParams();

    const onSubmit = async ({password}: any) => {
        await changePassword(params.email as string, params.recoverToken as string, password)
    }

    return (<Container>
        <PasswordForm onSubmit={onSubmit} />
    </Container>)
};

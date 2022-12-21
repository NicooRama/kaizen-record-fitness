/** @jsxImportSource @emotion/react */

import { RecoverPasswordEmailPage } from "@consus/react-forms-v2";
import {sendRecoverPasswordEmail} from "../authentication.actions";

export const RecoverPasswordPage = () => {
    const onSubmit = async ({username}: any) => {
        await sendRecoverPasswordEmail(username);
    }

    return (<RecoverPasswordEmailPage onSubmit={onSubmit} />)
};

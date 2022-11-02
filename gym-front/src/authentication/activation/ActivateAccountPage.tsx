/** @jsxImportSource @emotion/react */

import { ActivateAccountEmailPage } from "@consus/react-forms-v2";
import { sendActivationEmail } from "../authentication.actions";

export const ActivateAccountPage = () => {
    const onSubmit = async ({username} : any) => (
        await sendActivationEmail(username)
    )
    return (<ActivateAccountEmailPage onSubmit={onSubmit} />)
};

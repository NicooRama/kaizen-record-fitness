/** @jsxImportSource @emotion/react */

import { ActivateAccountEmailPage } from "@consus/react-forms-v2";
import { sendActivationEmail } from "../authentication.actions";

interface Props {
}

export const ActivateAccountPage = ({}: Props) => {
    const onSubmit = async ({username} : any) => {
        await sendActivationEmail(username);
    }
    return (<ActivateAccountEmailPage onSubmit={onSubmit} />)
};

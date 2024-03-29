

import { ActivateAccountEmailPage } from "@consus/react-forms";
import { sendActivationEmail } from "../authentication.actions";

export const ActivateAccountPage = () => {
    const onSubmit = async ({username} : any) => (
        await sendActivationEmail(username)
    )
    return (<ActivateAccountEmailPage onSubmit={onSubmit} />)
};

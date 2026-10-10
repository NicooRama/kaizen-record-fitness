import {ActivateAccountEmailPage} from "@consus/react-forms";
import {sendActivationEmail} from "../authentication.actions";
import {AuthLayout} from "../AuthLayout";
import {PageTitle} from "../../shared/components/PageTitle";

export const ActivateAccountPage = () => {
    const onSubmit = async ({username}: { username: string }) => {
        await sendActivationEmail(username);
    }

    return (<AuthLayout>
        <PageTitle title={'Activar cuenta'}/>
        <ActivateAccountEmailPage onSubmit={onSubmit}/>
    </AuthLayout>)
};

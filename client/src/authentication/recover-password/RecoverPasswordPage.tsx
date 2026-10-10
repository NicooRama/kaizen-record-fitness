import {RecoverPasswordEmailPage} from "@consus/react-forms";
import {sendRecoverPasswordEmail} from "../authentication.actions";
import {AuthLayout} from "../AuthLayout";
import {PageTitle} from "../../shared/components/PageTitle";

export const RecoverPasswordPage = () => {
    const onSubmit = async ({username}: any) => {
        await sendRecoverPasswordEmail(username);
    }

    return (<AuthLayout>
        <PageTitle title={'Recuperar contraseña'}/>
        <RecoverPasswordEmailPage onSubmit={onSubmit}/>
    </AuthLayout>)
};

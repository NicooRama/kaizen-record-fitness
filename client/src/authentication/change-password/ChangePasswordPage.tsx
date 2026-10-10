import {PasswordForm} from "@consus/react-forms";
import {useParams} from "react-router-dom";
import {changePassword} from "../authentication.actions";
import {AuthLayout} from "../AuthLayout";
import {PageTitle} from "../../shared/components/PageTitle";

export const ChangePasswordPage = () => {
    const {email, recoverToken} = useParams();

    const onSubmit = async ({password}: any) => {
        await changePassword(email as string, recoverToken as string, password)
    }

    return (<AuthLayout>
        <PageTitle title={'Cambiar contraseña'}/>
        <PasswordForm onSubmit={onSubmit}/>
    </AuthLayout>)
};

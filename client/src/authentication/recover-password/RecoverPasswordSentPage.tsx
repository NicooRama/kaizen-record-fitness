import {RecoverPasswordEmailSentPage} from "@consus/react-forms";
import {useLocation} from "react-router-dom";
import {AuthLayout} from "../AuthLayout";
import {PageTitle} from "../../shared/components/PageTitle";

export const RecoverPasswordSentPage = () => {
    const location = useLocation();

    return (<AuthLayout>
        <PageTitle title={'Recuperar contraseña'}/>
        <RecoverPasswordEmailSentPage message={(location.state as any)?.message as string}/>
    </AuthLayout>)
};

import {ChangePasswordSuccessPage as ChangePasswordSuccess} from '@consus/react-forms';
import {useLocation, useNavigate} from "react-router-dom";
import {AuthLayout} from "../AuthLayout";
import {PageTitle} from "../../shared/components/PageTitle";

export const ChangePasswordSuccessPage = () => {
    const location = useLocation();
    const navigate = useNavigate();

    return (<AuthLayout>
        <PageTitle title={'Cambiar contraseña'}/>
        <ChangePasswordSuccess message={(location.state as any)?.message as string}
                               onLoginClick={() => navigate('/ingresar')}/>
    </AuthLayout>)
};

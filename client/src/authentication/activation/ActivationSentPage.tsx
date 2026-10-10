import {useLocation} from "react-router-dom";
import {ActivationEmailSentPage} from "@consus/react-forms";
import {AuthLayout} from "../AuthLayout";
import {PageTitle} from "../../shared/components/PageTitle";

export const ActivationSentPage = () => {
    const location = useLocation();
    return (<AuthLayout>
        <PageTitle title={'Activación de cuenta'}/>
        <ActivationEmailSentPage title={"¡Activación enviada!"} message={(location.state as any)?.message as string}/>
    </AuthLayout>)
};

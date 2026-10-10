import {Loader, ResultMessage} from "@consus/react-ui";
import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import {activateAccount} from "../authentication.actions";
import {AuthLayout} from "../AuthLayout";
import {PageTitle} from "../../shared/components/PageTitle";

export const ActivationPage = () => {
    const {email, recoverToken} = useParams();
    const [result, setResult] = useState<{ error: boolean, message: string }>();

    useEffect(() => {
        if (email && recoverToken) {
            activateAccount(email, recoverToken).then(setResult);
        }
    }, [email, recoverToken]);

    return (<AuthLayout>
        <PageTitle title={'Activación de cuenta'}/>
        {!result && <Loader center={true}/>}
        {result && <ResultMessage message={result.message} error={result.error} title={"¡Cuenta activada!"}/>}
    </AuthLayout>)
};

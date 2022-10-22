/** @jsxImportSource @emotion/react */

import { Container, Loader, ResultMessage } from "@consus/react-ui-v2";
import { activateAccount } from "../authentication.actions";
import {useEffect, useState} from "react";
import { useParams } from "react-router-dom";

interface Props {
}

export const ActivationPage = ({}: Props) => {
    const params: {email?: string, recoverToken?: string} = useParams();
    const [error, setError] = useState(false);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const {email, recoverToken} = params;
        if(email && recoverToken) {
            setLoading(true);
            activateAccount(email, recoverToken).then(({error, message}) => {
                setError(error);
                setMessage(message);
            }).finally(() => setLoading(false));
        }
    }, [params])

    return (<Container>
        {
            loading && <Loader center={true} />
        }
        {
            message && <ResultMessage message={message} error={error} title={"¡Exito!"}/>
        }
    </Container>)
};


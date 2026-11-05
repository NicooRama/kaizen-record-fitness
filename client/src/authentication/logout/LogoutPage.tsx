import {useEffect} from "react";
import {useAuth0} from "@auth0/auth0-react";
import {Loader} from "@consus/react-ui";
import {clearQueryCache} from "../../core/queryClient";
import {clearTokenGetter} from "../../core/axios";
import {basename} from "../../basename";

export const LogoutPage = () => {
    const {logout} = useAuth0();

    useEffect(() => {
        // También lo guardado en el dispositivo: el próximo que entre no ve lo del anterior.
        clearQueryCache().catch(() => undefined).finally(() => {
            clearTokenGetter();
            logout({logoutParams: {returnTo: `${window.location.origin}${basename}/`}});
        });
    }, [logout]);

    return <Loader center={true}/>;
};

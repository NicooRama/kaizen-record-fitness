import {useEffect} from "react";
import {Loader} from "@consus/react-ui";
import {logout} from "../authentication.actions";
import {clearQueryCache} from "../../core/queryClient";

export const LogoutPage = () => {
    useEffect(() => {
        // También lo guardado en el dispositivo: el próximo que entre no ve lo del anterior.
        clearQueryCache().catch(() => undefined).finally(logout);
    }, []);

    return <Loader center={true}/>;
};

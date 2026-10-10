import {ReactElement} from "react";
import {Navigate} from "react-router-dom";
import {Loader} from "@consus/react-ui";
import {useIsAdmin} from "../../../authentication/authentication.hooks";
import {RequireAuth} from "./RequireAuth";

/**
 * Deja pasar solo a los admins (`ADMIN_USER_IDS` del server). Es una guarda de
 * navegación: quien valida cada escritura es el server.
 */
export const RequireAdmin = ({children}: { children: ReactElement }): ReactElement => {
    const [isAdmin, loading] = useIsAdmin();
    return (
        <RequireAuth>
            {loading ? <Loader center/> : isAdmin ? children : <Navigate to={'/'} replace/>}
        </RequireAuth>
    );
};

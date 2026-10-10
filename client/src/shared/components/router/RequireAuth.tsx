import {ReactElement} from "react";
import {Navigate, useLocation} from "react-router-dom";
import {useLoggedIn} from "../../../authentication/authentication.hooks";

interface Props {
    /** A dónde redirigir si no hay sesión. Default: '/ingresar'. */
    redirectTo?: string;
    children: ReactElement;
}

/**
 * Deja pasar solo con sesión iniciada. Guarda la ubicación en `state.from` para
 * que el login vuelva a donde estaba el usuario.
 */
export const RequireAuth = ({redirectTo = '/ingresar', children}: Props): ReactElement => {
    const location = useLocation();
    const isLoggedIn = useLoggedIn();

    if (!isLoggedIn) {
        return <Navigate to={redirectTo} replace state={{from: location}}/>;
    }
    return children;
};

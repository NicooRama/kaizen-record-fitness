import {ReactElement} from "react";
import {Navigate, useLocation} from "react-router-dom";
import {Loader} from "@consus/react-ui";
import {useIsAuthenticationLoading, useLoggedIn} from "../../../authentication/authentication.hooks";

interface Props {
    /** A dónde redirigir si no hay sesión. Default: '/ingresar'. */
    redirectTo?: string;
    children: ReactElement;
}

/**
 * Deja pasar solo con sesión iniciada. Mientras Auth0 revisa la sesión, el
 * loader. Guarda la ubicación en `state.from` para que el login vuelva a donde
 * estaba el usuario.
 */
export const RequireAuth = ({redirectTo = '/ingresar', children}: Props): ReactElement => {
    const location = useLocation();
    const isLoggedIn = useLoggedIn();
    const isLoading = useIsAuthenticationLoading();

    if (isLoading) {
        return <Loader center/>;
    }
    if (!isLoggedIn) {
        return <Navigate to={redirectTo} replace state={{from: location}}/>;
    }
    return children;
};

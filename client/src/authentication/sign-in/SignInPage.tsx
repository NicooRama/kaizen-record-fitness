import {useEffect} from "react";
import {useAuth0} from "@auth0/auth0-react";
import {Navigate, useLocation} from "react-router-dom";
import {Loader} from "@consus/react-ui";

/* El login lo hace Auth0 (Universal Login): esta pantalla solo redirige. */
export const SignInPage = () => {
    const {loginWithRedirect, isAuthenticated, isLoading} = useAuth0();
    const {state}: any = useLocation();
    const returnTo = state?.from ? `${state.from.pathname}${state.from.search || ''}` : '/';

    useEffect(() => {
        if (isLoading || isAuthenticated) {
            return;
        }
        loginWithRedirect({appState: {returnTo}});
    }, [isLoading, isAuthenticated, loginWithRedirect, returnTo]);

    if (isAuthenticated) return <Navigate to={returnTo} replace/>;

    return <Loader center={true}/>;
};

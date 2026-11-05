import {Route} from "react-router-dom";
import {lazyPage} from "../shared/lazyPage";

const SignInPage = lazyPage(() => import("./sign-in/SignInPage"), 'SignInPage');
const LogoutPage = lazyPage(() => import("./logout/LogoutPage"), 'LogoutPage');

/* Registrarse, recuperar la contraseña y activar la cuenta los resuelve Auth0. */
export const authenticationRoutes = () => {
    const key = (index: number) => `AuthRoute-${index}`;

    return ([
        <Route key={key(1)} path={"/ingresar"} element={<SignInPage/>}/>,
        <Route key={key(2)} path={"/salir"} element={<LogoutPage/>}/>,
    ])
};

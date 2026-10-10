import {Route} from "react-router-dom";
import {lazyPage} from "../shared/lazyPage";

const SignUpPage = lazyPage(() => import("./sign-up/SignUpPage"), 'SignUpPage');
const SignInPage = lazyPage(() => import("./sign-in/SignInPage"), 'SignInPage');
const LogoutPage = lazyPage(() => import("./logout/LogoutPage"), 'LogoutPage');
const TermsAndConditionsPage = lazyPage(() => import("./terms-and-conditions/TermsAndConditionsPage"), 'TermsAndConditionsPage');
const RecoverPasswordPage = lazyPage(() => import("./recover-password/RecoverPasswordPage"), 'RecoverPasswordPage');
const RecoverPasswordSentPage = lazyPage(() => import("./recover-password/RecoverPasswordSentPage"), 'RecoverPasswordSentPage');
const ActivateAccountPage = lazyPage(() => import("./activation/ActivateAccountPage"), 'ActivateAccountPage');
const ActivationSentPage = lazyPage(() => import("./activation/ActivationSentPage"), 'ActivationSentPage');
const ActivationPage = lazyPage(() => import("./activation/ActivationPage"), 'ActivationPage');
const ChangePasswordPage = lazyPage(() => import("./change-password/ChangePasswordPage"), 'ChangePasswordPage');
const ChangePasswordSuccessPage = lazyPage(() => import("./change-password/ChangePasswordSuccessPage"), 'ChangePasswordSuccessPage');

export const authenticationRoutes = () => {
    const key = (index: number) => `AuthRoute-${index}`;

    return ([
        <Route key={key(1)} path={"/registrarse"} element={<SignUpPage/>}/>,
        <Route key={key(2)} path={"/ingresar"} element={<SignInPage/>}/>,
        <Route key={key(3)} path={"/terminos-y-condiciones"} element={<TermsAndConditionsPage/>}/>,
        <Route key={key(4)} path={"/salir"} element={<LogoutPage/>}/>,
        <Route key={key(5)} path={"/cuenta/recuperar-contrasena"} element={<RecoverPasswordPage/>}/>,
        <Route key={key(6)} path={"/cuenta/reenviar-activacion"} element={<ActivateAccountPage/>}/>,
        <Route key={key(7)} path={"/cuenta/recuperar-contrasena/exito"} element={<RecoverPasswordSentPage/>}/>,
        <Route key={key(8)} path={"/registrarse/exito"} element={<ActivationSentPage/>}/>,
        <Route key={key(9)} path={"/cuenta/reenviar-activacion/exito"} element={<ActivationSentPage/>}/>,
        <Route key={key(10)} path={"/cuenta/activar/:email/:recoverToken"} element={<ActivationPage/>}/>,
        <Route key={key(11)} path={"/cuenta/cambiar-contrasena/:email/:recoverToken"} element={<ChangePasswordPage/>}/>,
        <Route key={key(12)} path={"/cuenta/cambiar-contrasena/exito"} element={<ChangePasswordSuccessPage/>}/>,
    ])
};

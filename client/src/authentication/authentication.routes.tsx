import { SignUpPage } from "./sign-up/SignUpPage";
import {Route} from "react-router-dom";
import {ActivationSentPage} from "./activation/ActivationSentPage";
import {ActivationPage} from "./activation/ActivationPage";
import { LogoutPage } from "./logout/LogoutPage";
import { SignInPage } from "./sign-in/SignInPage";
import { TermsAndConditionsPage } from "./terms-and-conditions/TermsAndConditionsPage";
import {RecoverPasswordPage} from "./recover-password/RecoverPasswordPage";
import {RecoverPasswordSentPage} from "./recover-password/RecoverPasswordSentPage";
import {ActivateAccountPage} from "./activation/ActivateAccountPage";
import {ChangePasswordPage} from "./change-password/ChangePasswordPage";
import { ChangePasswordSuccessPage } from "./change-password/ChangePasswordSuccessPage";

export const authenticationRoutes = () => {
    return ([
        <Route exact path={"/registrarse"} component={SignUpPage} />,
        <Route exact path={"/ingresar"} component={SignInPage} />,
        <Route exact path={"/terminos-y-condiciones"} component={TermsAndConditionsPage} />,
        <Route exact path={"/salir"} component={LogoutPage} />,
        <Route exact path={"/cuenta/recuperar-contrasena"} component={RecoverPasswordPage} />,
        <Route exact path={"/cuenta/reenviar-activacion"} component={ActivateAccountPage} />,
        <Route exact path={"/cuenta/recuperar-contrasena/exito"} component={RecoverPasswordSentPage} />,
        <Route exact path={["/registrarse/exito", "/cuenta/reenviar-activacion/exito"]} component={ActivationSentPage} />,
        <Route exact path={"/cuenta/activar/:email/:recoverToken"} component={ActivationPage} />,
        <Route exact path={"/cuenta/cambiar-contrasena/:email/:recoverToken"} component={ChangePasswordPage} />,
        <Route exact path={"/cuenta/cambiar-contrasena/exito"} component={ChangePasswordSuccessPage} />,
    ])
};

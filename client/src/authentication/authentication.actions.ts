import {authenticationService} from "./authentication.service";
import {NotifierService} from "../shared/notifier.service";
import {navigateTo, replaceTo} from "../shared/history";
import {messages} from "../core/messages";
import {deleteAuthorizationHeader, setAuthorizationHeader} from "../core/axios";
import {clearSession, saveSession} from "./authentication.storage";

export const signIn = async (username: string, password: string, previousPath?: string) => {
    let response;
    try {
        response = await authenticationService.signIn(username, password);
    } catch (e: any) {
        NotifierService.showError(e?.response?.data?.message);
        console.error(e);
        return;
    }
    setAuthorizationHeader(response.data.token);
    saveSession(response.data.token, response.data.user);
    replaceTo(previousPath || '/');
}

export const signUp = async (username: string, password: string) => {
    let response;
    try {
        response = await authenticationService.signUp(username, password);
    } catch (e: any) {
        NotifierService.showError(e?.response?.data?.message);
        console.error(e);
        return;
    }
    navigateTo('/registrarse/exito', {message: response.data.message});
}

export const logout = () => {
    deleteAuthorizationHeader();
    clearSession();
    replaceTo('/ingresar');
}

export const sendActivationEmail = async (email: string) => {
    let response;
    try {
        response = await authenticationService.sendActivateAccountEmail(email);
    } catch (e: any) {
        NotifierService.showError(e?.response?.data?.message);
        if (e?.response?.data?.code === 'user.already.active') {
            navigateTo('/ingresar');
        }
        console.error(e);
        return;
    }
    navigateTo('/cuenta/reenviar-activacion/exito', {message: response.data.message});
}

export const sendRecoverPasswordEmail = async (email: string) => {
    let response;
    try {
        response = await authenticationService.sendRecoverPasswordEmail(email);
    } catch (e: any) {
        NotifierService.showError(e?.response?.data?.message);
        return;
    }
    navigateTo('/cuenta/recuperar-contrasena/exito', {message: response.data.message});
}

export const activateAccount = async (email: string, recoverToken: string) => {
    try {
        const response = await authenticationService.activateAccount(email, recoverToken);
        return {error: false, message: response.data.message as string};
    } catch (e: any) {
        console.error(e);
        return {error: true, message: (e?.response?.data?.message || messages.defaultError) as string};
    }
}

export const changePassword = async (email: string, recoverToken: string, password: string) => {
    let response;
    try {
        response = await authenticationService.changePassword(email, recoverToken, password);
    } catch (e: any) {
        console.error(e);
        NotifierService.showError(e?.response?.data?.message || messages.defaultError);
        return;
    }
    navigateTo('/cuenta/cambiar-contrasena/exito', {message: response.data.message});
}

import {authenticationService} from "./authentication.service";
import {NotifierService} from "../shared/notifier/notifier.service";
import {history} from "../shared/history";
import {messages} from "../core/messages";
import {basename} from "../basename";

export const sendActivationEmail = async (email: string) => {
    let response;
    try {
        response = await authenticationService.sendActivateAccountEmail(email);
    } catch (e: any) {
        NotifierService.showError(e?.response?.data?.message);
        if(e?.response?.data?.code === 'user.already.active') {
            history.push('/ingresar');
        }
        console.error(e);
        return;
    }
    history.push('/cuenta/reenviar-activacion/exito', {message: response.data.message});
}


export const sendRecoverPasswordEmail = async (email: string) => {
    let response;
    try {
        response = await authenticationService.sendRecoverPasswordEmail(email);
    } catch (e: any) {
        NotifierService.showError(e?.response?.data?.message);
        return;
    }
    history.push('/cuenta/recuperar-contrasena/exito', {message: response.data.message});
}

export const activateAccount = async (email: string, recoverToken: string) => {
    let response;
    try {
        response = await authenticationService.activateAccount(email, recoverToken);
    } catch (e: any) {
        console.error(e);
        return {
            error: true,
            message: e?.response?.data?.message || messages.defaultError
        }
    }
    return {
        error: false,
        message: response.data.message,
    }
}

export const changePassword = async (email: string, recoverToken: string, password: string) => {
    let response;
    try {
        response = await authenticationService.changePassword(email, recoverToken, password);
    } catch (e: any) {
        console.error(e);
        return e?.response?.data?.message || messages.defaultError;
    }
    history.push('/cuenta/cambiar-contrasena/exito', {message: response.data.message});
}

export const signIn = async (username: string, password: string, previousLocation?: string) => {
    let response;
    try{
        response = await authenticationService.signIn(username, password);
    }catch (e: any) {
        NotifierService.showError(e?.response?.data?.message);
        console.error(e);
        return;
    }
    localStorage.setItem('token', response.data.token)
    localStorage.setItem('user', JSON.stringify(response.data.user))
    window.location.href = previousLocation || `${basename}/`;
}

export const signUp = async (username: string, password: string) => {
    let response;
    try {
        response = await authenticationService.signUp(username, password);
    } catch (e: any) {
        NotifierService.showError(e?.response?.data?.message);
        console.error(e);
        return;
    };
    history.push('/registrarse/exito', {message: response.data.message});
}

export const logout = async () => {
    try {
        await localStorage.removeItem('token');
        await localStorage.removeItem('user');
    } catch (e) {
        NotifierService.showError();
        return;
    }
    window.location.href = "/";
}

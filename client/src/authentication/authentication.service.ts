import {authAxiosInstance} from "../core/axios";
import {basename} from "../basename";
import {SessionUser} from "./authentication.interface";

/** El color de los mails de activación y recuperación (brand-700 de la paleta). */
const EMAIL_COLOR = '#bc5a00';

const frontBaseUrl = `${window.location.protocol}//${window.location.host}${basename}`;
const activateBaseUrl = `${frontBaseUrl}/cuenta/activar`;
const changePasswordBaseUrl = `${frontBaseUrl}/cuenta/cambiar-contrasena`;

export const authenticationService = {
    signIn: (username: string, password: string) =>
        authAxiosInstance.post<{ token: string, user: SessionUser }>('/users/authentication', {username, password}),
    signUp: (username: string, password: string) =>
        authAxiosInstance.post('/users', {username, password, frontActivateBaseUrl: activateBaseUrl, color: EMAIL_COLOR}),
    sendActivateAccountEmail: (email: string) =>
        authAxiosInstance.post('/account/email/account', {email, frontBaseUrl: activateBaseUrl, color: EMAIL_COLOR}),
    sendRecoverPasswordEmail: (email: string) =>
        authAxiosInstance.post('/account/email/password', {email, frontBaseUrl: changePasswordBaseUrl, color: EMAIL_COLOR}),
    activateAccount: (email: string, recoverToken: string) =>
        authAxiosInstance.post('/account/account', {email, recoverToken}),
    changePassword: (email: string, recoverToken: string, password: string) =>
        authAxiosInstance.patch('/account/password', {email, recoverToken, password}),
};

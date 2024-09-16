import {theme} from "../theme";
import {authAxiosInstance, deleteAuthorizationHeader, setAuthorizationHeader} from "../core/axios";
import {basename} from "../basename";

const signUp = (activateBaseUrl: string, color?: string) => async (username: string, password: string) => {
    let response;
    try {
        response = await authAxiosInstance.post('/users', {username, password, frontActivateBaseUrl: activateBaseUrl, color})
    } catch (e) {
        throw e;
    }
    setAuthorizationHeader(response.data.token)
    return response;
};

const signIn = (username: string, password: string) => {
    return authAxiosInstance.post('/users/authentication', {username, password})
};

const signOut = async () => {
    let response;

    try {
        response = await authAxiosInstance.get('/users/authentication');
    } catch (e) {
        throw e;
    }

    deleteAuthorizationHeader();
    return response;
};

const sendActivateAccountEmail = (activateBaseUrl: string, color?: string) => async(email: string) => {
    return await authAxiosInstance.post('/account/email/account', {email, frontBaseUrl: activateBaseUrl, color});
}

const sendRecoverPasswordEmail = (changePasswordBaseUrl: string, color?: string) => async(email: string) => {
    return await authAxiosInstance.post('/account/email/password', {email, frontBaseUrl: changePasswordBaseUrl, color});
}

const activateAccount = async (email: string, recoverToken: string) => {
    return await authAxiosInstance.post('/account/account', {email, recoverToken});
}

const changePassword = async (email: string, recoverToken: string, password: string) => {
    return await authAxiosInstance.patch('/account/password', {email, recoverToken, password});
}

const AuthenticationService = (activateBaseUrl: string, changePasswordBaseUrl: string, color?: string) => ({
    signUp: signUp(activateBaseUrl, color),
    signIn,
    signOut,
    sendActivateAccountEmail: sendActivateAccountEmail(activateBaseUrl, color),
    sendRecoverPasswordEmail: sendRecoverPasswordEmail(changePasswordBaseUrl, color),
    activateAccount,
    changePassword,
});

const baseUrl = `${window.location.protocol}//${window.location.host}/${basename}`;

export const authenticationService = AuthenticationService(`${baseUrl}/cuenta/activar`, `${baseUrl}/cuenta/cambiar-contrasena`, theme.colors.primary.normal);

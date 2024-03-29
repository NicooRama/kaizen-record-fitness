export const config = {
    //@ts-ignore
    authenticationApiUrl: import.meta.env.VITE_AUTHENTICATION_API,
}


if(!config.authenticationApiUrl) {
    throw new Error('VITE_AUTHENTICATION_API is not defined');
}

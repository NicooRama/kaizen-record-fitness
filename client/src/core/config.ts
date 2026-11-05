export const config = {
    auth0: {
        domain: import.meta.env.VITE_AUTH0_DOMAIN,
        clientId: import.meta.env.VITE_AUTH0_CLIENT_ID,
        audience: import.meta.env.VITE_AUTH0_AUDIENCE,
    },
}

if (!config.auth0.domain || !config.auth0.clientId) {
    throw new Error('VITE_AUTH0_DOMAIN / VITE_AUTH0_CLIENT_ID no están definidos (ver client/.env.example)');
}

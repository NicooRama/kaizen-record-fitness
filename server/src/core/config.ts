import {config as dotEnvConfig} from "dotenv";

dotEnvConfig();

export const config = {
    port: process.env.PORT || 8080,
    mongoUri: process.env.MONGO_URI,
    logPath: process.env.LOG_PATH,
    storageApi: {
        url: process.env.STORAGE_API_URL,
        apiKey: process.env.STORAGE_API_KEY,
    },
    apiKey: process.env.X_API_KEY,
    /** Orígenes que pueden llamar a la API desde otro dominio, separados por coma. Vacío: solo el mismo origen. */
    corsOrigins: (process.env.CORS_ORIGINS || '').split(',').map(origin => origin.trim()).filter(Boolean),
    /** Los `sub` de Auth0 que pueden modificar los datos compartidos, como los estáticos. Separados por coma. */
    adminUserIds: (process.env.ADMIN_USER_IDS || '').split(',').map(id => id.trim()).filter(Boolean),
    /** El mismo tenant/API que usa el cliente (VITE_AUTH0_*). */
    auth0: {
        domain: process.env.AUTH0_DOMAIN,
        clientId: process.env.AUTH0_CLIENT_ID,
        audience: process.env.AUTH0_AUDIENCE,
        customKey: process.env.AUTH0_CUSTOM_KEY,
    },
};

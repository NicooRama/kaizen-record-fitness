import {config as dotEnvConfig} from "dotenv";

dotEnvConfig();

export const config = {
    port: process.env.PORT || 8080,
    mongoUri: process.env.MONGO_URI,
    logPath: process.env.LOG_PATH,
    jwtSecret: process.env.JWT_SECRET,
    storageApi: {
        url: process.env.STORAGE_API_URL,
        apiKey: process.env.STORAGE_API_KEY,
    },
    apiKey: process.env.X_API_KEY,
    /** Ids de usuario (authapi) que pueden modificar los datos compartidos, como los estáticos. Separados por coma. */
    adminUserIds: (process.env.ADMIN_USER_IDS || '').split(',').map(id => id.trim()).filter(Boolean),
};

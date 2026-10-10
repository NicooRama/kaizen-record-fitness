import {NextFunction, Request, Response} from 'express';
import {constants} from 'http2';
import {validateToken as validateTokenCore,
    addUserToBody as addUserToBodyCore,
    addUserIdToQuery as addUserIdToQueryCore,
    apiKeyValidator as apiKeyValidatorCore,
    ApiError,
} from '@consus/node-core';

import {config} from "../core/config";

export const validateToken = validateTokenCore(config.jwtSecret);
export const addUserToBody = addUserToBodyCore();
export const addUserIdToQuery = addUserIdToQueryCore();
export const apiKeyValidator = apiKeyValidatorCore(config.apiKey)

export const isAdminUser = (userId?: string) => !!userId && config.adminUserIds.includes(String(userId));

/**
 * Para modificar datos compartidos (los estáticos): la API key, que usan los
 * scripts, o un usuario logueado que esté en `ADMIN_USER_IDS`.
 *
 * authapi no tiene roles, así que la lista de admins vive en la config del
 * server. Antes estas rutas solo aceptaban la API key, y el front nunca la
 * mandó: el backoffice de estáticos no podía guardar nada.
 */
export const adminOrApiKey = (req: Request, res: Response, next: NextFunction) => {
    if (config.apiKey && req.headers['x-api-key'] === config.apiKey) return next();
    return validateToken(req as any, res, (error?: unknown) => {
        if (error) return next(error);
        if (isAdminUser((req as any).user?._id)) return next();
        return next(new ApiError(constants.HTTP_STATUS_FORBIDDEN, 'Forbidden', 'Solo un administrador puede modificar los estáticos'));
    });
};

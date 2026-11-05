import {NextFunction, Request, Response} from 'express';
import {constants} from 'http2';
import {
    addUserToBody as addUserToBodyCore,
    addUserIdToQuery as addUserIdToQueryCore,
    apiKeyValidator as apiKeyValidatorCore,
    ApiError,
    UserRequest,
} from '@consus/node-core';

import {config} from "../core/config";
import {checkAuth0Jwt} from "./auth0.middlewares";

const checkJwt = checkAuth0Jwt({domain: config.auth0.domain, audience: config.auth0.audience});

/**
 * Pasa el token de Auth0 a `req.user`.
 *
 * Es el `auth0ToUserRequest` de node-core, pero sin asumir que el token trae el
 * claim propio (`AUTH0_CUSTOM_KEY`): ese claim lo agrega una Action del tenant, y
 * en un tenant sin ella el de node-core explota leyendo `.email` de `undefined`.
 * Solo hace falta el `sub`; el mail es informativo. Igual que en el diario.
 */
const auth0ToUser = (req: UserRequest & { auth?: any }, res: Response, next: NextFunction) => {
    if (req.auth?.sub === undefined) {
        return next();
    }
    req.user = {
        _id: req.auth.sub,
        username: req.auth[config.auth0.customKey]?.email || req.auth.email,
    } as any;
    next();
};

/**
 * Valida el access token de Auth0 y deja el usuario en `req.user`. Un token
 * ausente o inválido termina en 401 (lo traduce `auth0ErrorMiddleware`).
 */
export const validateToken = (req: Request, res: Response, next: NextFunction) => {
    checkJwt(req as any, res, (error?: unknown) => {
        if (error) return next(error);
        auth0ToUser(req as any, res, next);
    });
};

export const addUserToBody = addUserToBodyCore();
export const addUserIdToQuery = addUserIdToQueryCore();
export const apiKeyValidator = apiKeyValidatorCore(config.apiKey)

export const isAdminUser = (userId?: string) => !!userId && config.adminUserIds.includes(String(userId));

/**
 * Para modificar datos compartidos (los estáticos): la API key, que usan los
 * scripts, o un usuario logueado cuyo `sub` de Auth0 esté en `ADMIN_USER_IDS`.
 */
export const adminOrApiKey = (req: Request, res: Response, next: NextFunction) => {
    if (config.apiKey && req.headers['x-api-key'] === config.apiKey) return next();
    return validateToken(req, res, (error?: unknown) => {
        if (error) return next(error);
        if (isAdminUser((req as any).user?._id)) return next();
        return next(new ApiError(constants.HTTP_STATUS_FORBIDDEN, 'Forbidden', 'Solo un administrador puede modificar los estáticos'));
    });
};

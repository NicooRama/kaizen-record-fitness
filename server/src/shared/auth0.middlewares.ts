import {NextFunction, Request, Response} from "express";
import {constants} from "http2";
import {expressjwt} from "express-jwt";
import jwksRsa from "jwks-rsa";
import {ApiError} from "@consus/node-core";

/**
 * `checkAuth0Jwt` y `auth0ErrorMiddleware` de `@consus/node-core` (>= 1.0.55),
 * copiados acá: esa versión pide mongoose 6 y este server sigue en mongoose 5.
 * Cuando se actualice mongoose, se borra y se importan de node-core.
 */
export const checkAuth0Jwt = ({domain, audience}: { domain?: string, audience?: string }) => expressjwt({
    secret: jwksRsa.expressJwtSecret({
        cache: true,
        rateLimit: true,
        jwksUri: `https://${domain}/.well-known/jwks.json`,
    }) as any,
    audience,
    issuer: `https://${domain}/`,
    algorithms: ["RS256"],
});

/* Un token ausente o inválido llega como `UnauthorizedError`: se responde 401. */
export const auth0ErrorMiddleware = (error: any, req: Request, res: Response, next: NextFunction) => {
    if (error?.name === 'UnauthorizedError') {
        return next(new ApiError(constants.HTTP_STATUS_UNAUTHORIZED, 'Unauthorized', error.code));
    }
    next(error);
};

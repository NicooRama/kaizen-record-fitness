import {NextFunction, Request, Response} from "express";
import {constants} from "http2";
import {ApiError} from "@consus/node-core";
import cors from "cors";
import helmet from "helmet";
import {rateLimit} from "express-rate-limit";
import {config} from "./config";

const isProduction = process.env.NODE_ENV === 'production';

/**
 * El cliente lo sirve este mismo server (y en desarrollo, Vite con un proxy): para
 * el navegador la API es del mismo origen y CORS no hace falta. Solo se habilitan
 * los orígenes de `CORS_ORIGINS`, para algún cliente que viva en otro dominio.
 */
export const corsMiddleware = cors({
    origin: config.corsOrigins,
    exposedHeaders: 'X-Total-Count',
});

/**
 * Headers de seguridad y CSP. La CSP solo aplica a lo que sirve Express (el build
 * del cliente en producción); en desarrollo la página la sirve Vite.
 * - Estilos en línea: los inyecta la librería de UI.
 * - Imágenes y videos de cualquier `https`: un ejercicio puede tener media por URL.
 * - Iframes de cualquier `https`: los videos de YouTube/Vimeo, y Auth0.
 */
export const helmetMiddleware = helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            imgSrc: ["'self'", 'data:', 'blob:', 'https:'],
            mediaSrc: ["'self'", 'blob:', 'https:'],
            fontSrc: ["'self'", 'data:'],
            connectSrc: ["'self'", `https://${config.auth0.domain}`],
            frameSrc: ["'self'", 'https:'],
            workerSrc: ["'self'"],
            manifestSrc: ["'self'"],
            objectSrc: ["'none'"],
            baseUri: ["'self'"],
            formAction: ["'self'"],
            frameAncestors: ["'self'"],
            upgradeInsecureRequests: isProduction ? [] : null,
        },
    },
    /* YouTube no reproduce un embed que llega sin Referer. */
    referrerPolicy: {policy: 'strict-origin-when-cross-origin'},
    /* Sin `includeSubDomains`: el dominio lo comparten otras apps. */
    strictTransportSecurity: isProduction ? {maxAge: 31536000, includeSubDomains: false} : false,
});

/** Un body que no se puede leer es culpa del cliente: 413 si es muy grande, 400 si no es JSON válido. */
export const bodyParserErrorMiddleware = (error: any, req: Request, res: Response, next: NextFunction) => {
    if (error?.type === 'entity.too.large') {
        return next(new ApiError(constants.HTTP_STATUS_PAYLOAD_TOO_LARGE, 'Payload Too Large', `El body supera el máximo de ${error.limit} bytes`));
    }
    if (error?.type === 'entity.parse.failed') {
        return next(new ApiError(constants.HTTP_STATUS_BAD_REQUEST, 'Bad Request', 'El body no es un JSON válido'));
    }
    next(error);
};

const tooManyRequests = (detail: string) => ({status: 429, title: 'Too Many Requests', detail});

/**
 * Tope de pedidos por IP. Alcanza de sobra para un entrenamiento (el autoguardado
 * manda un pedido por serie) y frena a un script que martille la API.
 */
export const apiRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 1000,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: tooManyRequests('Demasiados pedidos. Esperá unos minutos y volvé a intentar.'),
});

/** Las subidas son pesadas (hasta 100 MB): un tope aparte, mucho más bajo. */
export const uploadRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 30,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: tooManyRequests('Demasiadas subidas. Esperá unos minutos y volvé a intentar.'),
});

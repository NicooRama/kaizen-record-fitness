import {NextFunction, Request, Response} from "express";
import {ApiLogger} from "@consus/node-core";
import {ApiError, LoggedRequest} from "@consus/node-core";
import {constants} from "http2";

export const createGymErrorHandler = (logger: ApiLogger) => {
    return (error: Error, req: LoggedRequest, res: Response, next: NextFunction): Response => {
        const apiError = new ApiError(constants.HTTP_STATUS_INTERNAL_SERVER_ERROR, 'Internal error', 'Unexpected error');
        logger.error('Unexpected error', {req, error})
        return res.status(apiError.status).json({...apiError, name: undefined});
    }
};

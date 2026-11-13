import express, { Request, Response } from 'express';
import compression from "compression";
import bodyParser from "body-parser";
import {connectToMongo} from "./core/mongo";
import {apiRateLimit, bodyParserErrorMiddleware, corsMiddleware, helmetMiddleware, uploadRateLimit} from "./core/security";
import {config} from "./core/config";
import {logger} from "./core/logger";
import {Result, logId, uncaughtExceptionHandler} from "@consus/node-core";
import {auth0ErrorMiddleware} from "@consus/node-core";
import {createErrorHandlerMiddleware} from "@consus/node-core";
import {createGymErrorHandler} from "./core/error.middleware";
import {staticRouter} from "./static/static.router";
import {staticTypeRouter} from "./static/staticType.router";
import {exerciseRouter} from "./exercise/exercise.router";
import {routineRouter} from "./routine/routine.router";
import {trainingRouter} from "./training/training.router";
import path from "path";
import {runningRouter} from "./running/running.router";
import {meRouter} from "./user/me.router";

export const app = express();
connectToMongo();

const baseUrl = '/fitness';
const apiBaseUrl = `${baseUrl}/api`;

/* En producción hay un proxy adelante (en la red de Docker): se le cree el
   X-Forwarded-For solo a ese, así el rate limit ve la IP real y no se puede falsear. */
app.set('trust proxy', 'loopback, uniquelocal');

app.use(logId);
app.use(helmetMiddleware);
app.use(corsMiddleware);
app.use(compression());
/* Los archivos viajan por multipart (`POST /exercises/media`): el JSON es chico. */
app.use(bodyParser.urlencoded({extended: false, limit: '1mb'}));
app.use(bodyParser.json({limit: '1mb'}));

app.use(`${apiBaseUrl}/exercises/media`, uploadRateLimit);
app.use(apiBaseUrl, apiRateLimit);

app.use(`${apiBaseUrl}/exercises`, exerciseRouter);
app.use(`${apiBaseUrl}/routines`, routineRouter);
app.use(`${apiBaseUrl}/trainings`, trainingRouter);
app.use(`${apiBaseUrl}/runnings`, runningRouter);
app.use(`${apiBaseUrl}/statics`, staticRouter);
app.use(`${apiBaseUrl}/static-types`, staticTypeRouter);
app.use(`${apiBaseUrl}/me`, meRouter);

app.get(`${apiBaseUrl}/api/health`, (_, res) => {
    res.json({status: "UP"})
});

app.use(express.static(path.join(__dirname, '../../client/build')));
app.use(baseUrl, express.static(path.join(__dirname, '../../client/build')));

app.get(`**`, (req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, '../../client/build/index.html'));
});

app.use(bodyParserErrorMiddleware);
app.use(auth0ErrorMiddleware);
app.use(createErrorHandlerMiddleware(logger));
app.use(createGymErrorHandler(logger));
uncaughtExceptionHandler(logger);

/* En los tests, supertest levanta la app solo: escuchar en el puerto haría chocar a los archivos de test entre sí. */
if (process.env.NODE_ENV !== 'jest') app.listen(config.port, () => {
    logger.info(`App listening in port: ${config.port}`, {
        action: 'SERVER_START',
        result: Result.SUCCESS,
        params: {
            mode: process.env.NODE_ENV || 'development',
        }
    });
});

export default app;


import express, { Request, Response } from 'express';
import compression from "compression";
import bodyParser from "body-parser";
import {connectToMongo} from "./core/mongo";
import cors from "cors";
import {config} from "./core/config";
import {logger} from "./core/logger";
import {Result, logId, uncaughtExceptionHandler} from "@consus/node-core";
import {auth0ErrorMiddleware} from "./shared/auth0.middlewares";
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

app.use(logId);
app.use(cors({credentials: true, origin: true, exposedHeaders: 'X-Total-Count'}));
app.use(compression());
app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json({limit: '500mb'}));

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

app.use(auth0ErrorMiddleware);
app.use(createErrorHandlerMiddleware(logger));
app.use(createGymErrorHandler(logger));
uncaughtExceptionHandler(logger);

app.listen(config.port, () => {
    logger.info(`App listening in port: ${config.port}`, {
        action: 'SERVER_START',
        result: Result.SUCCESS,
        params: {
            mode: process.env.NODE_ENV || 'development',
        }
    });
});

export default app;


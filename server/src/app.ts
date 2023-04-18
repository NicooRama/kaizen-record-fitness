import express, { Request, Response } from 'express';
import compression from "compression";
import bodyParser from "body-parser";
import {connectToMongo} from "./core/mongo";
import cors from "cors";
import {config} from "./core/config";
import {logger} from "./core/logger";
import {Result, logId} from "@consus/node-core";
import {createErrorHandlerMiddleware} from "@consus/node-core";
import {createGymErrorHandler} from "./core/error.middleware";
import {staticRouter} from "./static/static.router";
import {staticTypeRouter} from "./static/staticType.router";
import {exerciseRouter} from "./exercise/exercise.router";
import {routineRouter} from "./routine/routine.router";
import {trainingRouter} from "./training/training.router";
import path from "path";
import {runningRouter} from "./running/running.router";

export const app = express();
connectToMongo();

app.use(logId);
app.use(cors({credentials: true, origin: true, exposedHeaders: 'X-Total-Count'}));
app.use(compression());
app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json({limit: '50mb'}));

app.use('/api/exercises', exerciseRouter);
app.use('/api/routines', routineRouter);
app.use('/api/trainings', trainingRouter);
app.use('/api/runnings', runningRouter);
app.use('/api/statics', staticRouter);
app.use('/api/static-types', staticTypeRouter);

app.get("/api/health", (_, res) => {
    res.json({status: "UP"})
});

app.use(express.static(path.join(__dirname, '../../client/build')));
app.use(`/`, express.static(path.join(__dirname, '../../client/build')));

app.get(`**`, (req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, '../../client/build/index.html'));
});

app.use(createErrorHandlerMiddleware(logger));
app.use(createGymErrorHandler(logger));

export const server = app.listen(config.port, () => {
    logger.info(`App listening in port: ${config.port}`, {
        action: 'SERVER_START',
        result: Result.SUCCESS,
        params: {
            mode: process.env.NODE_ENV || 'development',
        }
    });
});


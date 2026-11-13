import {ApiError, apiLogging, LoggedRequest, MongoRequest, UserRequest} from "@consus/node-core";
import {NextFunction, Response} from "express";
import {constants} from "http2";
import {Types} from "mongoose";
import {logger} from "../core/logger";
import {TrainingService} from "./training.service";
import {TrainingModel} from "./training.model";
import {trainingMessages} from "./training.messages";

const logging = apiLogging(logger, 'Training history')
const dayLogging = apiLogging(logger, 'Training day')

const findTrainingExerciseHistory = async (req: LoggedRequest & MongoRequest & UserRequest, res: Response, next: NextFunction): Promise<void> => {
    logging.all.start(req);
    const {baseId} = req.params;
    if (!Types.ObjectId.isValid(baseId)) {
        return next(new ApiError(constants.HTTP_STATUS_BAD_REQUEST, 'Bad Request', `Id de ejercicio inválido: ${baseId}`));
    }
    try {
        const history = await TrainingService.findTrainingExerciseHistory(req.user._id, baseId);
        res.json(history);
    } catch (error) {
        // Sin `next`, el pedido quedaba colgado hasta el timeout del cliente.
        logging.all.error(req, error);
        return next(error);
    }
    logging.all.finish(req);
}

/**
 * Guarda un solo día del entrenamiento (`days[dayIndex]`).
 *
 * Es lo que usa el autoguardado del registro: mandar el entrenamiento entero
 * —con la copia de la rutina y todos los días— en cada serie sería pesado con
 * datos móviles en el gimnasio. La propiedad la valida `validateOwnership` y el
 * body `trainingDaySchema` antes de llegar acá.
 */
const updateDay = async (req: LoggedRequest & MongoRequest & UserRequest, res: Response, next: NextFunction): Promise<void> => {
    dayLogging.update.start(req);
    const dayIndex = Number(req.params.dayIndex);
    try {
        // `$set` sobre un índice que no existe crearía días vacíos en el medio.
        const [training] = await TrainingModel.aggregate([
            {$match: {_id: new Types.ObjectId(req.params.id), userId: req.user._id}},
            {$project: {daysCount: {$size: '$days'}}},
        ]);
        if (!training || !Number.isInteger(dayIndex) || dayIndex < 0 || dayIndex >= training.daysCount) {
            return next(new ApiError(constants.HTTP_STATUS_NOT_FOUND, 'Not found', trainingMessages.DAY_NOT_FOUND));
        }
        // Sin proyección: un `$slice` sobre `days` choca con la exclusión que Mongoose
        // agrega sola para `__v` del tipo de estático (`select: false`, dentro de cada
        // ejercicio) y Mongo responde "Path collision".
        const updated = await TrainingModel.findOneAndUpdate(
            {_id: req.params.id, userId: req.user._id},
            {$set: {[`days.${dayIndex}`]: req.body, updatedAt: new Date()}},
            {new: true},
        );
        res.json({message: trainingMessages.DAY_UPDATED_SUCCESSFULLY, data: updated?.toObject().days[dayIndex]});
    } catch (error) {
        dayLogging.update.error(req, error);
        return next(error);
    }
    dayLogging.update.finish(req);
}

export const TrainingController = {
    findTrainingExerciseHistory,
    updateDay,
}

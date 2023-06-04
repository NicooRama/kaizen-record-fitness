"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.trainingRouter = void 0;
const express_1 = require("express");
const node_core_1 = require("@consus/node-core");
const training_model_1 = require("./training.model");
const training_validation_1 = require("./training.validation");
const training_messages_1 = require("./training.messages");
const logger_1 = require("../core/logger");
const user_middlewares_1 = require("../shared/user.middlewares");
const training_controller_1 = require("./training.controller");
exports.trainingRouter = (0, express_1.Router)();
const trainingController = (0, node_core_1.ApiController)(training_model_1.TrainingModel, {
    created: training_messages_1.trainingMessages.SAVE_SUCCESSFULLY,
    updated: training_messages_1.trainingMessages.UPDATED_SUCCESSFULLY,
    removed: training_messages_1.trainingMessages.REMOVED_SUCCESSFULLY,
    notFound: training_messages_1.trainingMessages.NOT_FOUND,
}, (0, node_core_1.apiLogging)(logger_1.logger, 'Training'));
exports.trainingRouter.use(user_middlewares_1.validateToken);
exports.trainingRouter.get(`/exercises/:baseId`, [], training_controller_1.TrainingController.findTrainingExerciseHistory);
exports.trainingRouter.get('/:id', [
    node_core_1.parseQueryParams,
    (0, node_core_1.validateOwnership)(training_model_1.TrainingModel),
], trainingController.find);
exports.trainingRouter.get('', [
    node_core_1.parseQueryParams,
    user_middlewares_1.addUserIdToQuery,
], trainingController.all);
exports.trainingRouter.post('', [
    (0, node_core_1.validateBody)((0, training_validation_1.trainingValidationSchema)(true)),
    user_middlewares_1.addUserToBody,
    training_validation_1.checkTrainingExists,
], trainingController.create);
exports.trainingRouter.patch('/:id', [
    (0, node_core_1.validateBody)((0, training_validation_1.trainingValidationSchema)(false)),
    (0, node_core_1.validateOwnership)(training_model_1.TrainingModel),
    user_middlewares_1.addUserToBody,
    training_validation_1.checkTrainingExists,
], trainingController.update);
exports.trainingRouter.delete('/:id', [
    (0, node_core_1.validateOwnership)(training_model_1.TrainingModel)
], trainingController.remove);
//# sourceMappingURL=training.router.js.map
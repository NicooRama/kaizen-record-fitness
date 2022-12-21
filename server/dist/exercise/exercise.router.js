"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.exerciseRouter = void 0;
const express_1 = require("express");
const node_core_1 = require("@consus/node-core");
const exercise_model_1 = require("./exercise.model");
const exercise_validation_1 = require("./exercise.validation");
const exercise_messages_1 = require("./exercise.messages");
const logger_1 = require("../core/logger");
const user_middlewares_1 = require("../shared/user.middlewares");
const exercise_middleware_1 = require("./exercise.middleware");
exports.exerciseRouter = (0, express_1.Router)();
const exerciseController = (0, node_core_1.ApiController)(exercise_model_1.ExerciseModel, {
    created: exercise_messages_1.exerciseMessages.SAVE_SUCCESSFULLY,
    updated: exercise_messages_1.exerciseMessages.UPDATED_SUCCESSFULLY,
    removed: exercise_messages_1.exerciseMessages.REMOVED_SUCCESSFULLY,
    notFound: exercise_messages_1.exerciseMessages.NOT_FOUND,
}, (0, node_core_1.apiLogging)(logger_1.logger, 'Exercise'));
exports.exerciseRouter.use(user_middlewares_1.validateToken);
exports.exerciseRouter.get('/:id', [
    node_core_1.parseQueryParams,
    (0, node_core_1.validateOwnershipOrSystem)(exercise_model_1.ExerciseModel)
], exerciseController.find);
exports.exerciseRouter.get('', [
    node_core_1.parseQueryParams,
    user_middlewares_1.addUserIdToQuery
], exerciseController.allOfUser);
exports.exerciseRouter.post('', [
    (0, node_core_1.validateBody)((0, exercise_validation_1.exerciseValidationSchema)(true)),
    user_middlewares_1.addUserToBody,
    exercise_validation_1.checkExerciseExists,
    exercise_middleware_1.uploadImages,
], exerciseController.create);
exports.exerciseRouter.patch('/:id', [
    (0, node_core_1.validateBody)((0, exercise_validation_1.exerciseValidationSchema)(false)),
    (0, node_core_1.validateOwnership)(exercise_model_1.ExerciseModel),
    user_middlewares_1.addUserToBody,
    exercise_validation_1.checkExerciseExists,
    exercise_middleware_1.uploadImages,
], exerciseController.update);
exports.exerciseRouter.delete('/:id', [
    (0, node_core_1.validateOwnership)(exercise_model_1.ExerciseModel)
], exerciseController.remove);
//# sourceMappingURL=exercise.router.js.map
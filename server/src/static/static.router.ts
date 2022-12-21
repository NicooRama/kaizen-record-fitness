import {StaticModel} from "./static.model";
import {ApiController, apiLogging} from "@consus/node-core";
import {parseQueryParams} from "@consus/node-core";
import {validateBody} from "@consus/node-core";
import {checkStaticExists, staticValidationSchema} from "./static.validation";
import {Router} from "express";
import {apiKeyValidator} from "../shared/user.middlewares";
import {staticMessages} from "./static.messages";
import {logger} from "../core/logger";

export const staticRouter = Router();

const staticController = ApiController(StaticModel, {
    created: staticMessages.STATIC_SAVE_SUCCESSFULLY,
    updated: staticMessages.STATIC_UPDATED_SUCCESSFULLY,
    removed: staticMessages.STATIC_REMOVED_SUCCESSFULLY,
    notFound: staticMessages.STATIC_NOT_FOUND,
}, apiLogging(logger, 'Static'));

//TODO: misma logica que en foods para que el usuario pueda tener sus propias comidas
staticRouter.post('', [
    apiKeyValidator,
    validateBody(staticValidationSchema(true)),
    checkStaticExists
], staticController.create);

staticRouter.get('', [parseQueryParams], staticController.all);

staticRouter.get('/:id', [parseQueryParams], staticController.find);

staticRouter.patch('/:id', [apiKeyValidator, validateBody(staticValidationSchema(false)), checkStaticExists], staticController.update);

staticRouter.delete('/:id', [apiKeyValidator], staticController.remove);

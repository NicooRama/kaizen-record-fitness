import {Router} from "express";
import {apiLogging, validateBody} from "@consus/node-core";
import {
    validateUniqueStaticTypeAccessor,
    staticTypeValidationSchema, checkStaticTypeNameExists
} from "./staticType.validation";
import {parseQueryParams} from "@consus/node-core";
import {ApiController} from "@consus/node-core";
import {StaticTypeModel} from "./staticType.model";
import {apiKeyValidator} from "../shared/user.middlewares";
import {staticTypeMessages} from "./staticType.messages";
import {logger} from "../core/logger";
import {find} from "./staticType.controller";

export const staticTypeRouter = Router();

const staticTypeController = ApiController(StaticTypeModel, {
    created: staticTypeMessages.STATIC_TYPE_SAVE_SUCCESSFULLY,
    updated: staticTypeMessages.STATIC_TYPE_UPDATED_SUCCESSFULLY,
    removed: staticTypeMessages.STATIC_TYPE_REMOVED_SUCCESSFULLY,
    notFound: staticTypeMessages.STATIC_TYPE_NOT_FOUND,
}, apiLogging(logger, 'Static Type'));

staticTypeRouter.post('', [
    apiKeyValidator,
    validateBody(staticTypeValidationSchema(true)),
    validateUniqueStaticTypeAccessor,
    checkStaticTypeNameExists
], staticTypeController.create);

staticTypeRouter.get('', [parseQueryParams], staticTypeController.all);

staticTypeRouter.get('/:id', [parseQueryParams], find);

staticTypeRouter.patch('/:id', [
    apiKeyValidator,
    validateBody(staticTypeValidationSchema(false)),
    validateUniqueStaticTypeAccessor,
    checkStaticTypeNameExists
], staticTypeController.update);

staticTypeRouter.delete('/:id', [apiKeyValidator,], staticTypeController.remove);

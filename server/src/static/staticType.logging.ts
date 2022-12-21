import {apiLogging, ApiLogging} from "@consus/node-core";
import { logger } from "../core/logger";

export const staticTypeLogging: ApiLogging = apiLogging(logger, 'StaticType');

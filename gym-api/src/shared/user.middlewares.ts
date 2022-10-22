import {validateToken as validateTokenCore,
    addUserToBody as addUserToBodyCore,
    addUserIdToQuery as addUserIdToQueryCore,
    apiKeyValidator as apiKeyValidatorCore,
} from '@consus/node-core';

import {config} from "../core/config";

export const validateToken = validateTokenCore(config.jwtSecret);
export const addUserToBody = addUserToBodyCore();
export const addUserIdToQuery = addUserIdToQueryCore();
export const apiKeyValidator = apiKeyValidatorCore(config.apiKey)

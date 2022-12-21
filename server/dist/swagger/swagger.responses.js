"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorResponses = void 0;
const content = {
    'application/json': {
        schema: {
            type: 'object',
            properties: {
                code: {
                    type: 'string'
                },
                message: {
                    type: 'string',
                }
            }
        }
    }
};
exports.errorResponses = {
    400: {
        description: 'Incorrect parameters were found in the request',
        content
    },
    403: {
        description: 'Forbidden',
        content
    },
};
//# sourceMappingURL=swagger.responses.js.map
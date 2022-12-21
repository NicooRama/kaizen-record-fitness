"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Static = void 0;
const swagger_utils_1 = require("../../swagger/swagger.utils");
exports.Static = {
    type: 'object',
    properties: {
        name: {
            type: 'string',
            example: 'Desayuno',
        },
        type: {
            $ref: (0, swagger_utils_1.schemaPath)('StaticType'),
        },
        description: {
            type: 'string',
            example: 'Lorem ipsum'
        },
        features: {
            type: 'array',
            items: {
                $ref: (0, swagger_utils_1.schemaPath)('Feature'),
            }
        },
        order: {
            type: 'number',
            example: 0,
        }
    },
    required: ['name', 'type'],
};
//# sourceMappingURL=static.components.js.map
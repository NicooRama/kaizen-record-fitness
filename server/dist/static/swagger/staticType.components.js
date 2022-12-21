"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StaticType = void 0;
exports.StaticType = {
    type: 'object',
    properties: {
        name: {
            type: 'string',
            example: 'Comidas'
        },
        accessor: {
            type: 'string',
            example: 'meal'
        },
        description: {
            type: 'string',
            example: 'Lorem ipsum',
        }
    },
    required: ['name', 'accessor']
};
//# sourceMappingURL=staticType.components.js.map
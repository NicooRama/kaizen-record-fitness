"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.staticPaths = void 0;
const static_messages_1 = require("../static.messages");
const swagger_utils_1 = require("../../swagger/swagger.utils");
const static_components_1 = require("./static.components");
const schemaName = 'Static';
const staticRequestSchema = static_components_1.Static;
exports.staticPaths = {
    '/api/statics/': {
        get: Object.assign({}, (0, swagger_utils_1.listEndpoint)('Statics list', 'Returns a list of system statics', 'Statics list', schemaName, {
            fields: 'name,type',
            filters: {
                oneFieldExample: 'name=Desayuno',
                manyFieldsExample: 'name=Desayuno,order=0',
                nestedFieldsExample: 'name=Desayuno,type.accessor=meal',
            },
            sort: {
                ascendingExample: 'name',
                descendingExample: '-name',
                manyFieldsSortExample: 'name,-type',
            }
        })),
        post: Object.assign(Object.assign({}, (0, swagger_utils_1.createEndpoint)('Create Static', 'Creates a system static', staticRequestSchema, 'Static created', static_messages_1.staticMessages.STATIC_SAVE_SUCCESSFULLY, schemaName)), { security: [{ apiKey: '[]' }] }),
    },
    '/api/statics/{id}': {
        get: Object.assign({}, (0, swagger_utils_1.detailsEndpoint)('Static details', 'Returns the static details', 'Static details', schemaName)),
        patch: Object.assign(Object.assign({}, (0, swagger_utils_1.updateEndpoint)('Static update', 'Updates an existing system static', staticRequestSchema, 'Static updated', static_messages_1.staticMessages.STATIC_UPDATED_SUCCESSFULLY, schemaName)), { security: [{ apiKey: '[]' }] }),
        delete: Object.assign(Object.assign({}, (0, swagger_utils_1.deleteEndpoint)('Static delete', 'Returns success message', 'Success message', static_messages_1.staticMessages.STATIC_REMOVED_SUCCESSFULLY, schemaName)), { security: [{ apiKey: '[]' }] }),
    }
};
//# sourceMappingURL=static.paths.js.map
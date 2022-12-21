"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.staticTypePaths = void 0;
const staticType_messages_1 = require("../staticType.messages");
const swagger_utils_1 = require("../../swagger/swagger.utils");
const staticType_components_1 = require("./staticType.components");
const schemaName = 'StaticType';
const staticTypeRequestSchema = staticType_components_1.StaticType;
exports.staticTypePaths = {
    '/api/static-types/': {
        get: Object.assign({}, (0, swagger_utils_1.listEndpoint)('Static types list', 'Returns a list of system static types', 'Static types list', schemaName, {
            fields: 'name,accessor',
            filters: {
                oneFieldExample: 'name=Comidas',
                manyFieldsExample: 'name=Comidas,accessor=meal',
            },
            sort: {
                ascendingExample: 'name',
                descendingExample: '-name',
                manyFieldsSortExample: 'name,-accessor',
            }
        })),
        post: Object.assign(Object.assign({}, (0, swagger_utils_1.createEndpoint)('Create Static Type', 'Creates a system static type', staticTypeRequestSchema, 'Static type created', staticType_messages_1.staticTypeMessages.STATIC_TYPE_SAVE_SUCCESSFULLY, schemaName)), { security: [{ apiKey: '[]' }] }),
    },
    '/api/static-types/{id}': {
        get: Object.assign({}, (0, swagger_utils_1.detailsEndpoint)('Static type details', 'Returns the static type details', 'Static type details', schemaName)),
        patch: Object.assign(Object.assign({}, (0, swagger_utils_1.updateEndpoint)('Static type update', 'Updates an existing system static type', staticTypeRequestSchema, 'Static type updated', staticType_messages_1.staticTypeMessages.STATIC_TYPE_UPDATED_SUCCESSFULLY, schemaName)), { security: [{ apiKey: '[]' }] }),
        delete: Object.assign(Object.assign({}, (0, swagger_utils_1.deleteEndpoint)('Static type delete', 'Returns success message', 'Success message', staticType_messages_1.staticTypeMessages.STATIC_TYPE_REMOVED_SUCCESSFULLY, schemaName)), { security: [{ apiKey: '[]' }] }),
    }
};
//# sourceMappingURL=staticType.paths.js.map
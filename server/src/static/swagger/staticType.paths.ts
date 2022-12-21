import {staticTypeMessages} from "../staticType.messages";
import {
    createEndpoint, deleteEndpoint, detailsEndpoint,
    listEndpoint,
    updateEndpoint
} from "../../swagger/swagger.utils";
import { StaticType } from "./staticType.components";

const schemaName = 'StaticType';

const staticTypeRequestSchema = StaticType;

export const staticTypePaths = {
    '/api/static-types/': {
        get: {
            ...listEndpoint('Static types list',
                'Returns a list of system static types',
                'Static types list',
                schemaName, {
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
                }),
        },
        post: {
            ...createEndpoint('Create Static Type',
                'Creates a system static type',
                staticTypeRequestSchema,
                'Static type created',
                staticTypeMessages.STATIC_TYPE_SAVE_SUCCESSFULLY,
                schemaName,
            ),
            security: [{ apiKey: '[]' }],
        },
    },
    '/api/static-types/{id}': {
        get: {
            ...detailsEndpoint('Static type details',
                'Returns the static type details',
                'Static type details',
                schemaName)
        },
        patch: {
            ...updateEndpoint(
                'Static type update',
                'Updates an existing system static type',
                staticTypeRequestSchema,
                'Static type updated',
                staticTypeMessages.STATIC_TYPE_UPDATED_SUCCESSFULLY,
                schemaName,
            ),
            security: [{ apiKey: '[]' }],
        },
        delete: {
            ...deleteEndpoint('Static type delete',
                'Returns success message',
                'Success message',
                staticTypeMessages.STATIC_TYPE_REMOVED_SUCCESSFULLY,
                schemaName),
            security: [{ apiKey: '[]' }],
        },
    }
}

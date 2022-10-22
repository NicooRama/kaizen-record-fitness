import {staticMessages} from "../static.messages";
import {
    createEndpoint, deleteEndpoint, detailsEndpoint,
    listEndpoint,
    updateEndpoint
} from "../../swagger/swagger.utils";
import {Static} from "./static.components";

const schemaName = 'Static';

const staticRequestSchema = Static;

export const staticPaths = {
    '/api/statics/': {
        get: {
            ...listEndpoint('Statics list',
                'Returns a list of system statics',
                'Statics list',
                schemaName, {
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
                }),
        },
        post: {
            ...createEndpoint('Create Static',
                'Creates a system static',
                staticRequestSchema,
                'Static created',
                staticMessages.STATIC_SAVE_SUCCESSFULLY,
                schemaName,
            ),
            security: [{ apiKey: '[]' }],
        },
    },
    '/api/statics/{id}': {
        get: {
            ...detailsEndpoint('Static details',
                'Returns the static details',
                'Static details',
                schemaName)
        },
        patch: {
            ...updateEndpoint(
                'Static update',
                'Updates an existing system static',
                staticRequestSchema,
                'Static updated',
                staticMessages.STATIC_UPDATED_SUCCESSFULLY,
                schemaName,
            ),
            security: [{ apiKey: '[]' }],
        },
        delete: {
            ...deleteEndpoint('Static delete',
                'Returns success message',
                'Success message',
                staticMessages.STATIC_REMOVED_SUCCESSFULLY,
                schemaName),
            security: [{ apiKey: '[]' }],
        },
    }
}

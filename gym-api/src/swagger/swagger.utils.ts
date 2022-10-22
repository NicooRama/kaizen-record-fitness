import {errorResponses} from "./swagger.responses";

export const jsonRequestBody = (schema: string | object) => {
    const parsedSchema = typeof schema === 'string' ? {
        $ref: schema
    } : schema;
    return {
        required: true,
        content: {
            'application/json': {
                schema: parsedSchema,
            }
        }
    }
};

export const jsonResponseBody = (description: string, schema: string | object, statusCode = 200) => {
    const parsedSchema = typeof schema === 'string' ? {
        $ref: schemaPath(schema),
    } : schema;
    return {
        [statusCode]: {
            description,
            content: {
                'application/json': {
                    schema: parsedSchema,
                }
            }
        },
    }
};

// TODO: agregar limit, offset y todo eso
export const listEndpoint = (summary: string, description: string, responseDescription: string, schemaName: string,
                             {
                                 fields = "",
                                 filters: {
                                     oneFieldExample = "",
                                     manyFieldsExample = "",
                                     nestedFieldsExample = "",
                                 } = {},
                                 sort: {
                                     ascendingExample = "",
                                     descendingExample = "",
                                     manyFieldsSortExample = "",
                                 } = {},
                             } = {}) => {
    const emptyExample = {
        value: '',
        summary: '--',
    };
    const filtersExamples: any = {
        emptyExample,
    };
    if (oneFieldExample) {
        filtersExamples.oneFieldExample = {
            value: oneFieldExample,
            summary: 'Filters by a field',
        };
    }
    if (manyFieldsExample) {
        filtersExamples.manyFieldsExample = {
            value: manyFieldsExample,
            summary: 'Filters by many fields',
        };
    }
    if (nestedFieldsExample) {
        filtersExamples.nestedFieldsExample = {
            value: nestedFieldsExample,
            summary: 'Filters by nested fields',
        };
    }

    const sortExamples: any = {
        emptyExample,
    }
    if(ascendingExample) {
        sortExamples.ascendingExample = {
            value: ascendingExample,
            summary: 'Sorts in ascending way',
        }
    }
    if(descendingExample) {
        sortExamples.descendingExample = {
            value: descendingExample,
            summary: 'Sorts in descending way',
        }
    }
    if(manyFieldsSortExample) {
        sortExamples.manyFieldsSortExample = {
            value: manyFieldsSortExample,
            summary: 'Sorts using many fields'
        }
    }

    return {
        summary,
        description,
        tags: [schemaName],
        parameters: [{
            name: 'fields',
            description: 'Returns specified fields (split by ",")',
            in: 'query',
            type: 'string',
            example: fields,
        },
            {
                name: 'filters',
                description: 'Filters by specified criteria',
                in: 'query',
                type: 'string',
                examples: filtersExamples,
            },
            {
                name: 'sort',
                description: 'Sorts by the specified criteria',
                in: 'query',
                type: 'string',
                examples: sortExamples,
            }
        ],
        security: [],
        responses: {
            ...listJsonResponseBody(responseDescription, schemaName),
            ...errorResponses,
        }
    }
}

export const createEndpoint = (
    summary: string,
    description: string,
    requestBodySchema: object,
    responseDescription: string,
    responseMessage: string,
    schemaName: string) => ({
        summary,
        description,
        tags: [schemaName],
        parameter: [],
        requestBody: jsonRequestBody(requestBodySchema),
        responses: {
            200: {
                description: responseDescription,
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            properties: {
                                message: {
                                    type: 'string',
                                    example: responseMessage,
                                },
                                data: {
                                    $ref: schemaPath(schemaName)
                                }
                            }
                        }
                    }
                }
            },
            ...errorResponses,
        }
    }
);

export const detailsEndpoint = (summary: string, description: string, responseDescription: string, schemaName: string) => (
    {
        summary,
        description,
        tags: [schemaName],
        parameters: [
            {
                name: 'id',
                description: `${schemaName} id`,
                in: 'path',
                required: true,
                type: 'string',
            }
        ],
        security: [],
        responses: {
            ...jsonResponseBody(responseDescription, schemaName),
            ...errorResponses,
        }
    }
);

export const deleteEndpoint = (
    summary: string,
    description: string,
    responseDescription: string,
    responseMessage: string,
    schemaName: string) => (
    {
        summary,
        description,
        tags: [schemaName],
        parameters: [
            {
                name: 'id',
                description: `${schemaName} id to delete`,
                in: 'path',
                required: true,
                type: 'string',
            }
        ],
        security: [],
        responses: {
            ...jsonResponseBody(responseDescription, {
                type: 'object',
                properties: {
                    message: {
                        type: 'string',
                        example: responseMessage,
                    },
                }
            }),
            ...errorResponses,
        }
    }
);

export const updateEndpoint = (
    summary: string,
    description: string,
    requestBodySchema: string | object,
    responseDescription: string,
    responseMessage: string,
    schemaName: string) => (
    {
        summary,
        description,
        tags: [schemaName],
        parameters: [
            {
                name: 'id',
                description: `${schemaName} id to update`,
                in: 'path',
                required: true,
                type: 'string',
            }
        ],
        security: [],
        requestBody: jsonRequestBody(requestBodySchema),
        responses: {
            200: {
                description: responseDescription,
                content: {
                    'application/json': {
                        schema: {
                            type: 'object',
                            properties: {
                                message: {
                                    type: 'string',
                                    example: responseMessage,
                                },
                                data: {
                                    $ref: schemaPath(schemaName)
                                }
                            }
                        }
                    }
                }
            },
            ...errorResponses,
        }
    }
)

export const listJsonResponseBody = (description, schemaName) => {
    return jsonResponseBody(description, {
        type: 'array',
        items: {
            $ref: schemaPath(schemaName)
        }
    })
};

export const schemaPath = (schema: string) => `#/components/schemas/${schema}`;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.schemaPath = exports.listJsonResponseBody = exports.updateEndpoint = exports.deleteEndpoint = exports.detailsEndpoint = exports.createEndpoint = exports.listEndpoint = exports.jsonResponseBody = exports.jsonRequestBody = void 0;
const swagger_responses_1 = require("./swagger.responses");
const jsonRequestBody = (schema) => {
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
    };
};
exports.jsonRequestBody = jsonRequestBody;
const jsonResponseBody = (description, schema, statusCode = 200) => {
    const parsedSchema = typeof schema === 'string' ? {
        $ref: (0, exports.schemaPath)(schema),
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
    };
};
exports.jsonResponseBody = jsonResponseBody;
// TODO: agregar limit, offset y todo eso
const listEndpoint = (summary, description, responseDescription, schemaName, { fields = "", filters: { oneFieldExample = "", manyFieldsExample = "", nestedFieldsExample = "", } = {}, sort: { ascendingExample = "", descendingExample = "", manyFieldsSortExample = "", } = {}, } = {}) => {
    const emptyExample = {
        value: '',
        summary: '--',
    };
    const filtersExamples = {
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
    const sortExamples = {
        emptyExample,
    };
    if (ascendingExample) {
        sortExamples.ascendingExample = {
            value: ascendingExample,
            summary: 'Sorts in ascending way',
        };
    }
    if (descendingExample) {
        sortExamples.descendingExample = {
            value: descendingExample,
            summary: 'Sorts in descending way',
        };
    }
    if (manyFieldsSortExample) {
        sortExamples.manyFieldsSortExample = {
            value: manyFieldsSortExample,
            summary: 'Sorts using many fields'
        };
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
        responses: Object.assign(Object.assign({}, (0, exports.listJsonResponseBody)(responseDescription, schemaName)), swagger_responses_1.errorResponses)
    };
};
exports.listEndpoint = listEndpoint;
const createEndpoint = (summary, description, requestBodySchema, responseDescription, responseMessage, schemaName) => ({
    summary,
    description,
    tags: [schemaName],
    parameter: [],
    requestBody: (0, exports.jsonRequestBody)(requestBodySchema),
    responses: Object.assign({ 200: {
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
                                $ref: (0, exports.schemaPath)(schemaName)
                            }
                        }
                    }
                }
            }
        } }, swagger_responses_1.errorResponses)
});
exports.createEndpoint = createEndpoint;
const detailsEndpoint = (summary, description, responseDescription, schemaName) => ({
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
    responses: Object.assign(Object.assign({}, (0, exports.jsonResponseBody)(responseDescription, schemaName)), swagger_responses_1.errorResponses)
});
exports.detailsEndpoint = detailsEndpoint;
const deleteEndpoint = (summary, description, responseDescription, responseMessage, schemaName) => ({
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
    responses: Object.assign(Object.assign({}, (0, exports.jsonResponseBody)(responseDescription, {
        type: 'object',
        properties: {
            message: {
                type: 'string',
                example: responseMessage,
            },
        }
    })), swagger_responses_1.errorResponses)
});
exports.deleteEndpoint = deleteEndpoint;
const updateEndpoint = (summary, description, requestBodySchema, responseDescription, responseMessage, schemaName) => ({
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
    requestBody: (0, exports.jsonRequestBody)(requestBodySchema),
    responses: Object.assign({ 200: {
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
                                $ref: (0, exports.schemaPath)(schemaName)
                            }
                        }
                    }
                }
            }
        } }, swagger_responses_1.errorResponses)
});
exports.updateEndpoint = updateEndpoint;
const listJsonResponseBody = (description, schemaName) => {
    return (0, exports.jsonResponseBody)(description, {
        type: 'array',
        items: {
            $ref: (0, exports.schemaPath)(schemaName)
        }
    });
};
exports.listJsonResponseBody = listJsonResponseBody;
const schemaPath = (schema) => `#/components/schemas/${schema}`;
exports.schemaPath = schemaPath;
//# sourceMappingURL=swagger.utils.js.map
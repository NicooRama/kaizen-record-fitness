export declare const jsonRequestBody: (schema: string | object) => {
    required: boolean;
    content: {
        'application/json': {
            schema: object;
        };
    };
};
export declare const jsonResponseBody: (description: string, schema: string | object, statusCode?: number) => {
    [x: number]: {
        description: string;
        content: {
            'application/json': {
                schema: object;
            };
        };
    };
};
export declare const listEndpoint: (summary: string, description: string, responseDescription: string, schemaName: string, { fields, filters: { oneFieldExample, manyFieldsExample, nestedFieldsExample, }, sort: { ascendingExample, descendingExample, manyFieldsSortExample, }, }?: {
    fields?: string;
    filters?: {
        oneFieldExample?: string;
        manyFieldsExample?: string;
        nestedFieldsExample?: string;
    };
    sort?: {
        ascendingExample?: string;
        descendingExample?: string;
        manyFieldsSortExample?: string;
    };
}) => {
    summary: string;
    description: string;
    tags: string[];
    parameters: ({
        name: string;
        description: string;
        in: string;
        type: string;
        example: string;
        examples?: undefined;
    } | {
        name: string;
        description: string;
        in: string;
        type: string;
        examples: any;
        example?: undefined;
    })[];
    security: any[];
    responses: {
        400: {
            description: string;
            content: {
                'application/json': {
                    schema: {
                        type: string;
                        properties: {
                            code: {
                                type: string;
                            };
                            message: {
                                type: string;
                            };
                        };
                    };
                };
            };
        };
        403: {
            description: string;
            content: {
                'application/json': {
                    schema: {
                        type: string;
                        properties: {
                            code: {
                                type: string;
                            };
                            message: {
                                type: string;
                            };
                        };
                    };
                };
            };
        };
    };
};
export declare const createEndpoint: (summary: string, description: string, requestBodySchema: object, responseDescription: string, responseMessage: string, schemaName: string) => {
    summary: string;
    description: string;
    tags: string[];
    parameter: any[];
    requestBody: {
        required: boolean;
        content: {
            'application/json': {
                schema: object;
            };
        };
    };
    responses: {
        400: {
            description: string;
            content: {
                'application/json': {
                    schema: {
                        type: string;
                        properties: {
                            code: {
                                type: string;
                            };
                            message: {
                                type: string;
                            };
                        };
                    };
                };
            };
        };
        403: {
            description: string;
            content: {
                'application/json': {
                    schema: {
                        type: string;
                        properties: {
                            code: {
                                type: string;
                            };
                            message: {
                                type: string;
                            };
                        };
                    };
                };
            };
        };
        200: {
            description: string;
            content: {
                'application/json': {
                    schema: {
                        type: string;
                        properties: {
                            message: {
                                type: string;
                                example: string;
                            };
                            data: {
                                $ref: string;
                            };
                        };
                    };
                };
            };
        };
    };
};
export declare const detailsEndpoint: (summary: string, description: string, responseDescription: string, schemaName: string) => {
    summary: string;
    description: string;
    tags: string[];
    parameters: {
        name: string;
        description: string;
        in: string;
        required: boolean;
        type: string;
    }[];
    security: any[];
    responses: {
        400: {
            description: string;
            content: {
                'application/json': {
                    schema: {
                        type: string;
                        properties: {
                            code: {
                                type: string;
                            };
                            message: {
                                type: string;
                            };
                        };
                    };
                };
            };
        };
        403: {
            description: string;
            content: {
                'application/json': {
                    schema: {
                        type: string;
                        properties: {
                            code: {
                                type: string;
                            };
                            message: {
                                type: string;
                            };
                        };
                    };
                };
            };
        };
    };
};
export declare const deleteEndpoint: (summary: string, description: string, responseDescription: string, responseMessage: string, schemaName: string) => {
    summary: string;
    description: string;
    tags: string[];
    parameters: {
        name: string;
        description: string;
        in: string;
        required: boolean;
        type: string;
    }[];
    security: any[];
    responses: {
        400: {
            description: string;
            content: {
                'application/json': {
                    schema: {
                        type: string;
                        properties: {
                            code: {
                                type: string;
                            };
                            message: {
                                type: string;
                            };
                        };
                    };
                };
            };
        };
        403: {
            description: string;
            content: {
                'application/json': {
                    schema: {
                        type: string;
                        properties: {
                            code: {
                                type: string;
                            };
                            message: {
                                type: string;
                            };
                        };
                    };
                };
            };
        };
    };
};
export declare const updateEndpoint: (summary: string, description: string, requestBodySchema: string | object, responseDescription: string, responseMessage: string, schemaName: string) => {
    summary: string;
    description: string;
    tags: string[];
    parameters: {
        name: string;
        description: string;
        in: string;
        required: boolean;
        type: string;
    }[];
    security: any[];
    requestBody: {
        required: boolean;
        content: {
            'application/json': {
                schema: object;
            };
        };
    };
    responses: {
        400: {
            description: string;
            content: {
                'application/json': {
                    schema: {
                        type: string;
                        properties: {
                            code: {
                                type: string;
                            };
                            message: {
                                type: string;
                            };
                        };
                    };
                };
            };
        };
        403: {
            description: string;
            content: {
                'application/json': {
                    schema: {
                        type: string;
                        properties: {
                            code: {
                                type: string;
                            };
                            message: {
                                type: string;
                            };
                        };
                    };
                };
            };
        };
        200: {
            description: string;
            content: {
                'application/json': {
                    schema: {
                        type: string;
                        properties: {
                            message: {
                                type: string;
                                example: string;
                            };
                            data: {
                                $ref: string;
                            };
                        };
                    };
                };
            };
        };
    };
};
export declare const listJsonResponseBody: (description: any, schemaName: any) => {
    [x: number]: {
        description: string;
        content: {
            'application/json': {
                schema: object;
            };
        };
    };
};
export declare const schemaPath: (schema: string) => string;

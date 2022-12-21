export declare const staticTypePaths: {
    '/api/static-types/': {
        get: {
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
        post: {
            security: {
                apiKey: string;
            }[];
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
    };
    '/api/static-types/{id}': {
        get: {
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
        patch: {
            security: {
                apiKey: string;
            }[];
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
        delete: {
            security: {
                apiKey: string;
            }[];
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
    };
};

export declare const errorResponses: {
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

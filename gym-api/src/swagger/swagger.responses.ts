const content = {
    'application/json': {
        schema: {
            type: 'object',
            properties: {
                code: {
                    type: 'string'
                },
                message: {
                    type: 'string',
                }
            }
        }
    }
}

export const errorResponses = {
    400: {
        description: 'Incorrect parameters were found in the request',
        content
    },
    403: {
        description: 'Forbidden',
        content
    },
}

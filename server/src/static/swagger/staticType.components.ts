export const StaticType = {
    type: 'object',
    properties: {
        name: {
            type: 'string',
            example: 'Comidas'
        },
        accessor: {
            type: 'string',
            example: 'meal'
        },
        description: {
            type: 'string',
            example: 'Lorem ipsum',
        }
    },
    required: ['name', 'accessor']
};

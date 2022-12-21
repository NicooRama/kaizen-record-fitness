import {schemaPath} from "../../swagger/swagger.utils";

export const Static = {
    type: 'object',
    properties: {
        name: {
            type: 'string',
            example: 'Desayuno',
        },
        type: {
            $ref: schemaPath('StaticType'),
        },
        description: {
            type: 'string',
            example: 'Lorem ipsum'
        },
        features: {
            type: 'array',
            items: {
                $ref: schemaPath('Feature'),
            }
        },
        order: {
            type: 'number',
            example: 0,
        }
    },
    required: ['name', 'type'],
}

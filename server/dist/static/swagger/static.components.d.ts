export declare const Static: {
    type: string;
    properties: {
        name: {
            type: string;
            example: string;
        };
        type: {
            $ref: string;
        };
        description: {
            type: string;
            example: string;
        };
        features: {
            type: string;
            items: {
                $ref: string;
            };
        };
        order: {
            type: string;
            example: number;
        };
    };
    required: string[];
};

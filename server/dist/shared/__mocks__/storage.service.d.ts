export declare const storageService: {
    createFolder: (name: string, path: string) => Promise<{}>;
    uploadFile: (name: string, url: string, path: string) => Promise<{
        data: {
            previewLink: string;
        };
    }>;
    uploadFoodImage: (foodId: string, url: string) => Promise<{
        data: {
            previewLink: string;
        };
    }>;
};

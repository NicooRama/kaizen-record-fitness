export declare const storageService: {
    createFolder: (name: string, path: string) => Promise<import("axios").AxiosResponse<any>>;
    uploadExerciseImageByBase64: (foodId: string, data: string) => Promise<import("axios").AxiosResponse<any>>;
    uploadExerciseImageByUrl: (foodId: string, url: string) => Promise<import("axios").AxiosResponse<any>>;
};

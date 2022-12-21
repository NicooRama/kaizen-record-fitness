
const createFolder = (name: string, path: string) => {
    return Promise.resolve(({}));
};

const uploadFile = (name: string, url: string, path: string) => {
    return Promise.resolve(({data: {
            previewLink: 'https://google.com'
        }}));
}

const uploadFoodImage = (foodId: string, url: string) => {
    return uploadFile(foodId, url, "Alimentary/Foods");
}

export const storageService = {
    createFolder,
    uploadFile,

    uploadFoodImage,
}

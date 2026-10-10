/** El archivo como data URL (`data:image/png;base64,…`), que es lo que espera el server para subirlo al storage. */
export const readAsDataUrl = (file: File) => new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
});

export const isVideoFile = (file: File) => file.type.startsWith('video/');

const VIDEO_URL = /youtube\.com|youtu\.be|vimeo\.com|\.(mp4|webm|mov)(\?|$)/i;

export const isVideoUrl = (url: string) => VIDEO_URL.test(url);

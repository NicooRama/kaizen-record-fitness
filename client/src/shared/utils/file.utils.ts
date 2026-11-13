export const isVideoFile = (file: File) => file.type.startsWith('video/');

/*
 * Lo que acepta el server para subir al storage (`server/src/exercise/exercise.media.ts`):
 * si cambia allá, cambia acá.
 */
export const MEDIA_TYPES = {
    image: ['image/png', 'image/jpeg', 'image/webp', 'image/gif'],
    video: ['video/mp4', 'video/webm', 'video/quicktime'],
};

export const MAX_MEDIA_BYTES = {
    image: 10 * 1024 * 1024,
    video: 100 * 1024 * 1024,
};

/** Los hosts desde los que el server deja subir una imagen por URL. */
export const UPLOAD_URL_HOSTS = ['kaizenrecord.com', 'localhost'];

export const isUploadableImageUrl = (url: string) => {
    try {
        return UPLOAD_URL_HOSTS.includes(new URL(url).hostname.toLowerCase());
    } catch {
        return false;
    }
};

const VIDEO_URL = /youtube\.com|youtu\.be|vimeo\.com|\.(mp4|webm|mov)(\?|$)/i;

export const isVideoUrl = (url: string) => VIDEO_URL.test(url);

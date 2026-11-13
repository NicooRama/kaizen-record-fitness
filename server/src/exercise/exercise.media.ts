/**
 * Qué media de un ejercicio acepta el server para subir al storage. El storage
 * publica los archivos en el mismo dominio que la app, así que solo pasan
 * imágenes y videos reales (nada de HTML o SVG) y las URLs que descarga tienen
 * que ser nuestras: si no, cualquiera podría hacer que el storage pida una URL
 * interna.
 */

export type MediaKind = 'image' | 'video';

export const MAX_MEDIA_BYTES: Record<MediaKind, number> = {
    image: 10 * 1024 * 1024,
    video: 100 * 1024 * 1024,
};

/* Tipo → extensión con la que se guarda; el tipo lo declara el cliente, así que además se mira la firma. */
const MEDIA_FORMATS: Record<string, { kind: MediaKind, extension: string, matches: (head: Buffer) => boolean }> = {
    'image/png': {kind: 'image', extension: 'png', matches: head => head.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))},
    'image/jpeg': {kind: 'image', extension: 'jpg', matches: head => head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff},
    'image/gif': {kind: 'image', extension: 'gif', matches: head => head.subarray(0, 4).toString('ascii') === 'GIF8'},
    'image/webp': {kind: 'image', extension: 'webp', matches: head => head.subarray(0, 4).toString('ascii') === 'RIFF' && head.subarray(8, 12).toString('ascii') === 'WEBP'},
    'video/mp4': {kind: 'video', extension: 'mp4', matches: head => head.subarray(4, 8).toString('ascii') === 'ftyp'},
    'video/quicktime': {kind: 'video', extension: 'mov', matches: head => ['ftyp', 'moov', 'mdat', 'wide', 'free'].includes(head.subarray(4, 8).toString('ascii'))},
    'video/webm': {kind: 'video', extension: 'webm', matches: head => head.subarray(0, 4).equals(Buffer.from([0x1a, 0x45, 0xdf, 0xa3]))},
};

export const MEDIA_TYPES = Object.keys(MEDIA_FORMATS);

/** Los hosts desde los que el storage puede descargar una imagen por URL. */
export const UPLOAD_URL_HOSTS = ['kaizenrecord.com', 'localhost'];

const megabytes = (bytes: number) => `${bytes / 1024 / 1024} MB`;

export type MediaCheck = { kind: MediaKind, extension: string } | { error: string };

/** Si el archivo se puede subir, devuelve si es imagen o video y su extensión; si no, el motivo. */
export const checkMediaFile = (buffer: Buffer, mimetype: string): MediaCheck => {
    const format = MEDIA_FORMATS[mimetype?.toLowerCase()];
    if (!format) {
        return {error: `Tipo de archivo no permitido (${mimetype}). Se aceptan: ${MEDIA_TYPES.join(', ')}`};
    }
    if (buffer.length > MAX_MEDIA_BYTES[format.kind]) {
        return {error: `El archivo supera el máximo de ${megabytes(MAX_MEDIA_BYTES[format.kind])}`};
    }
    if (!format.matches(buffer.subarray(0, 16))) {
        return {error: `El contenido del archivo no es un ${mimetype} válido`};
    }
    return {kind: format.kind, extension: format.extension};
};

/** Devuelve el motivo por el que el storage no puede descargar esa URL, o `undefined` si puede. */
export const invalidUploadUrl = (url: string): string | undefined => {
    let parsed: URL;
    try {
        parsed = new URL(url);
    } catch {
        return 'La URL no es válida';
    }
    if (!['http:', 'https:'].includes(parsed.protocol) || !UPLOAD_URL_HOSTS.includes(parsed.hostname.toLowerCase())) {
        return `Solo se pueden subir imágenes por URL desde ${UPLOAD_URL_HOSTS.join(' o ')}`;
    }
    return undefined;
};

/** Una imagen por URL se sube al storage si todavía no está guardada ahí. */
export const isImageUrlToUpload = (media: { url?: string, storedUrl?: string }) => !!media.url && !media.storedUrl;

import express from "express";
import request from "supertest";
import {checkMediaFile, detectImageType, isImageUrlToUpload, MAX_MEDIA_BYTES} from "../exercise.media";
import {exerciseValidationSchema} from "../exercise.validation";
import {receiveMediaFile, uploadImages, uploadMedia, uploadMediaFromUrl} from "../exercise.middleware";
import {storageService} from "../../shared/storage.service";
import * as remoteImage from "../../shared/remoteImage";
import {RemoteImageError} from "../../shared/remoteImage";

const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
const MP4 = Buffer.concat([Buffer.from([0, 0, 0, 0x18]), Buffer.from('ftypisom')]);

/* Un archivo de `bytes` bytes que empieza con `head`. */
const sized = (head: Buffer, bytes: number) => Buffer.concat([head, Buffer.alloc(bytes - head.length)]);

describe('exercise.media', () => {
    describe('checkMediaFile', () => {
        it('acepta una imagen png y un video mp4, con su extensión', () => {
            expect(checkMediaFile(PNG, 'image/png')).toEqual({kind: 'image', extension: 'png'});
            expect(checkMediaFile(MP4, 'video/mp4')).toEqual({kind: 'video', extension: 'mp4'});
        });

        it('rechaza tipos que no son imágenes ni videos, como svg o html', () => {
            expect(checkMediaFile(Buffer.from('<svg/>'), 'image/svg+xml')).toEqual({error: expect.stringMatching(/no permitido/)});
            expect(checkMediaFile(Buffer.from('<script/>'), 'text/html')).toEqual({error: expect.stringMatching(/no permitido/)});
        });

        it('rechaza un archivo cuyo contenido no coincide con el tipo declarado', () => {
            expect(checkMediaFile(Buffer.from('<html><script>alert(1)</script>'), 'image/png'))
                .toEqual({error: expect.stringMatching(/no es un image\/png/)});
        });

        it('acepta una imagen de 10 MB y rechaza una más grande', () => {
            expect(checkMediaFile(sized(PNG, MAX_MEDIA_BYTES.image), 'image/png')).toHaveProperty('kind', 'image');
            expect(checkMediaFile(sized(PNG, MAX_MEDIA_BYTES.image + 1), 'image/png')).toEqual({error: expect.stringMatching(/10 MB/)});
        });

        it('acepta un video de 100 MB y rechaza uno más grande', () => {
            expect(checkMediaFile(sized(MP4, MAX_MEDIA_BYTES.video), 'video/mp4')).toHaveProperty('kind', 'video');
            expect(checkMediaFile(sized(MP4, MAX_MEDIA_BYTES.video + 1), 'video/mp4')).toEqual({error: expect.stringMatching(/100 MB/)});
        });
    });

    describe('detectImageType', () => {
        it('reconoce la imagen por su firma, no por la extensión ni el content-type', () => {
            expect(detectImageType(PNG)).toBe('image/png');
            expect(detectImageType(Buffer.from([0xff, 0xd8, 0xff, 0xe0]))).toBe('image/jpeg');
        });

        it('no reconoce html, svg ni videos como imagen', () => {
            expect(detectImageType(Buffer.from('<html></html>'))).toBeUndefined();
            expect(detectImageType(Buffer.from('<svg/>'))).toBeUndefined();
            expect(detectImageType(MP4)).toBeUndefined();
        });
    });

    describe('isImageUrlToUpload', () => {
        it('sube una URL que todavía no está en el storage, pero no una que ya tiene storedUrl', () => {
            expect(isImageUrlToUpload({url: 'https://kaizenrecord.com/a.png'})).toBe(true);
            expect(isImageUrlToUpload({url: 'http://169.254.169.254/', storedUrl: 'https://kaizenrecord.com/storage/a.png'})).toBe(false);
        });
    });

    describe('exerciseValidationSchema', () => {
        const validate = (body: object) => exerciseValidationSchema(true).validate({name: 'Sentadilla', ...body});

        it('acepta media ya subida y videos de YouTube por URL', () => {
            const {error} = validate({
                images: [{storedUrl: 'https://kaizenrecord.com/storage/public/a.png'}],
                videos: [{storedUrl: 'https://kaizenrecord.com/storage/public/a.mp4'}, {url: 'https://www.youtube.com/watch?v=abc'}],
            });
            expect(error).toBeUndefined();
        });

        it('ya no acepta archivos en base64 dentro del ejercicio', () => {
            const {error} = validate({images: [{file: `data:image/png;base64,${PNG.toString('base64')}`}]});
            expect(error?.message).toMatch(/file" is not allowed/);
        });

        it('acepta una imagen por URL de cualquier sitio', () => {
            expect(validate({images: [{url: 'https://i.blogs.es/a.jpg'}]}).error).toBeUndefined();
        });

        it('rechaza una imagen por URL a un puerto que no es web o con credenciales', () => {
            expect(validate({images: [{url: 'http://example.com:27017/'}]}).error).toBeDefined();
            expect(validate({images: [{url: 'https://user:pass@example.com/a.png'}]}).error).toBeDefined();
        });

        it('rechaza URLs javascript:', () => {
            expect(validate({videos: [{url: 'javascript:alert(1)'}]}).error).toBeDefined();
            expect(validate({images: [{storedUrl: 'javascript:alert(1)'}]}).error).toBeDefined();
        });
    });

    describe('POST /media', () => {
        const app = express();
        app.post('/media', [receiveMediaFile], uploadMedia);
        app.use((error: any, req: any, res: any, next: any) => res.status(error.status).json(error));

        let upload: jest.SpyInstance;
        beforeEach(() => {
            upload = jest.spyOn(storageService, 'uploadExerciseMedia')
                .mockResolvedValue({data: {previewLink: 'https://kaizenrecord.com/storage/public/x.png'}} as any);
        });
        afterEach(() => upload.mockRestore());

        it('sube una imagen y devuelve su storedUrl, con un nombre único y la extensión del tipo', async () => {
            const res = await request(app).post('/media').attach('file', PNG, {filename: 'foto.png', contentType: 'image/png'});
            expect(res.status).toBe(200);
            expect(res.body).toEqual({kind: 'image', storedUrl: 'https://kaizenrecord.com/storage/public/x.png'});
            const [name, buffer, mimetype] = upload.mock.calls[0];
            expect(name).toMatch(/^[0-9a-f-]{36}\.png$/);
            expect(buffer.equals(PNG)).toBe(true);
            expect(mimetype).toBe('image/png');
        });

        it('rechaza un svg sin llegar al storage', async () => {
            const res = await request(app).post('/media').attach('file', Buffer.from('<svg/>'), {filename: 'x.svg', contentType: 'image/svg+xml'});
            expect(res.status).toBe(400);
            expect(upload).not.toHaveBeenCalled();
        });

        it('rechaza un html disfrazado de png', async () => {
            const res = await request(app).post('/media').attach('file', Buffer.from('<html></html>'), {filename: 'x.png', contentType: 'image/png'});
            expect(res.status).toBe(400);
            expect(res.body.detail).toMatch(/no es un image\/png/);
            expect(upload).not.toHaveBeenCalled();
        });

        it('responde 400 si no viene archivo', async () => {
            const res = await request(app).post('/media').field('nada', 'x');
            expect(res.status).toBe(400);
        });

        it('responde 502 si el storage falla', async () => {
            upload.mockRejectedValue(new Error('storage caído'));
            const res = await request(app).post('/media').attach('file', PNG, {filename: 'foto.png', contentType: 'image/png'});
            expect(res.status).toBe(502);
        });
    });

    describe('POST /media/url', () => {
        const app = express();
        app.use(express.json());
        app.post('/media/url', uploadMediaFromUrl);
        app.use((error: any, req: any, res: any, next: any) => res.status(error.status).json(error));

        let upload: jest.SpyInstance;
        let download: jest.SpyInstance;
        beforeEach(() => {
            upload = jest.spyOn(storageService, 'uploadExerciseMedia')
                .mockResolvedValue({data: {previewLink: 'https://kaizenrecord.com/storage/public/x.png'}} as any);
            download = jest.spyOn(remoteImage, 'downloadRemoteImage');
        });
        afterEach(() => jest.restoreAllMocks());

        it('descarga la imagen de cualquier sitio y la sube al storage con la extensión de su firma', async () => {
            download.mockResolvedValue({buffer: PNG, contentType: 'application/octet-stream'});

            const res = await request(app).post('/media/url').send({url: 'https://i.blogs.es/foto'});

            expect(res.status).toBe(200);
            expect(res.body).toEqual({kind: 'image', storedUrl: 'https://kaizenrecord.com/storage/public/x.png'});
            expect(download).toHaveBeenCalledWith('https://i.blogs.es/foto', {maxBytes: MAX_MEDIA_BYTES.image});
            const [name, , mimetype] = upload.mock.calls[0];
            expect(name).toMatch(/^[0-9a-f-]{36}\.png$/);
            expect(mimetype).toBe('image/png');
        });

        it('rechaza una página html sin subirla', async () => {
            download.mockResolvedValue({buffer: Buffer.from('<html></html>'), contentType: 'text/html'});

            const res = await request(app).post('/media/url').send({url: 'https://example.com/pagina'});

            expect(res.status).toBe(400);
            expect(res.body.detail).toMatch(/no es una imagen/);
            expect(upload).not.toHaveBeenCalled();
        });

        it('devuelve 400 con el motivo si la descarga no se permite', async () => {
            download.mockRejectedValue(new RemoteImageError('La URL apunta a una dirección interna'));

            const res = await request(app).post('/media/url').send({url: 'http://169.254.169.254/'});

            expect(res.status).toBe(400);
            expect(res.body.detail).toBe('La URL apunta a una dirección interna');
        });

        it('devuelve 400 si no viene la URL', async () => {
            const res = await request(app).post('/media/url').send({});
            expect(res.status).toBe(400);
            expect(download).not.toHaveBeenCalled();
        });

        it('devuelve 502 si el storage falla', async () => {
            download.mockResolvedValue({buffer: PNG});
            upload.mockRejectedValue(new Error('storage caído'));

            const res = await request(app).post('/media/url').send({url: 'https://i.blogs.es/a.png'});
            expect(res.status).toBe(502);
        });
    });

    describe('uploadImages (al guardar el ejercicio)', () => {
        afterEach(() => jest.restoreAllMocks());

        it('copia al storage las imágenes por URL que todavía no tienen storedUrl', async () => {
            jest.spyOn(remoteImage, 'downloadRemoteImage').mockResolvedValue({buffer: PNG});
            jest.spyOn(storageService, 'uploadExerciseMedia')
                .mockResolvedValue({data: {previewLink: 'https://kaizenrecord.com/storage/public/y.png'}} as any);
            const stored = {url: 'https://a.com/b.png', storedUrl: 'https://kaizenrecord.com/storage/public/ya.png'};
            const req: any = {body: {images: [{url: 'https://i.blogs.es/a.png'}, stored]}};
            const next = jest.fn();

            await uploadImages(req, {} as any, next);

            expect(req.body.images[0].storedUrl).toBe('https://kaizenrecord.com/storage/public/y.png');
            expect(req.body.images[1]).toBe(stored);
            expect(remoteImage.downloadRemoteImage).toHaveBeenCalledTimes(1);
            expect(next).toHaveBeenCalledWith();
        });
    });
});

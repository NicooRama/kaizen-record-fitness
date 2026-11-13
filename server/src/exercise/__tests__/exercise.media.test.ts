import express from "express";
import request from "supertest";
import {checkMediaFile, invalidUploadUrl, isImageUrlToUpload, MAX_MEDIA_BYTES} from "../exercise.media";
import {exerciseValidationSchema} from "../exercise.validation";
import {receiveMediaFile, uploadMedia} from "../exercise.middleware";
import {storageService} from "../../shared/storage.service";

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

    describe('invalidUploadUrl', () => {
        it.each([
            'https://kaizenrecord.com/storage/public/a.png',
            'http://localhost:9614/storage/a.png',
        ])('acepta %s', url => {
            expect(invalidUploadUrl(url)).toBeUndefined();
        });

        it.each([
            'https://i.blogs.es/a.jpg',
            'http://169.254.169.254/latest/meta-data',
            'http://127.0.0.1:27017',
            'http://10.0.0.5/admin',
            'https://kaizenrecord.com.evil.com/a.png',
            'https://kaizenrecord.com@evil.com/a.png',
            'file:///etc/passwd',
            'no es una url',
        ])('rechaza %s', url => {
            expect(invalidUploadUrl(url)).toBeDefined();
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

        it('rechaza una imagen por URL de otro dominio', () => {
            const {error} = validate({images: [{url: 'http://169.254.169.254/latest/meta-data'}]});
            expect(error?.message).toMatch(/Solo se pueden subir imágenes por URL/);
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
});

import dns from "dns";
import http from "http";
import https from "https";
import {EventEmitter} from "events";
import {Readable} from "stream";
import {downloadRemoteImage, invalidRemoteUrl, isPublicAddress, RemoteImageError} from "../remoteImage";

const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);

type FakeResponse = { status: number, body?: Buffer, headers?: Record<string, string> };

/* Respuestas por URL; cada llamada a http(s).get guarda la IP a la que conectaría. */
const fakeSite = (responses: Record<string, FakeResponse>) => {
    const connections: { url: string, address: string }[] = [];
    const fakeGet: any = (url: URL, options: any, callback: (res: any) => void) => {
        const request: any = new EventEmitter();
        request.destroy = (error?: Error) => error && request.emit('error', error);
        options.lookup(url.hostname, {}, (error: any, address: string) => connections.push({url: url.toString(), address}));
        const response = responses[url.toString()];
        process.nextTick(() => {
            if (!response) return request.emit('error', new Error('ECONNREFUSED'));
            const res: any = Readable.from(response.body ? [response.body] : []);
            res.statusCode = response.status;
            res.headers = response.headers || {};
            callback(res);
        });
        return request;
    };
    jest.spyOn(http, 'get').mockImplementation(fakeGet);
    jest.spyOn(https, 'get').mockImplementation(fakeGet);
    return connections;
};

/* El DNS devuelve estas IPs para cada host. */
const fakeDns = (hosts: Record<string, string[]>) => {
    jest.spyOn(dns, 'lookup').mockImplementation(((hostname: string, options: any, callback: any) => {
        const addresses = hosts[hostname];
        if (!addresses) return callback(new Error('ENOTFOUND'));
        callback(null, addresses.map(address => ({address, family: address.includes(':') ? 6 : 4})));
    }) as any);
};

const MAX = 1024;

describe('remoteImage', () => {
    afterEach(() => jest.restoreAllMocks());

    describe('isPublicAddress', () => {
        it.each(['93.184.216.34', '8.8.8.8', '2606:4700:4700::1111'])('%s es pública', address => {
            expect(isPublicAddress(address)).toBe(true);
        });

        it.each([
            '127.0.0.1', '10.0.0.5', '172.16.3.4', '192.168.1.10', '169.254.169.254', '100.64.0.1', '0.0.0.0',
            '::1', '::', 'fd00::1', 'fe80::1', '::ffff:127.0.0.1', '::ffff:10.0.0.1', 'no-es-ip',
        ])('%s no es pública', address => {
            expect(isPublicAddress(address)).toBe(false);
        });
    });

    describe('invalidRemoteUrl', () => {
        it.each(['https://i.blogs.es/a.jpg', 'http://cdn.example.com:80/a.png', 'https://example.com:443/a.webp'])('acepta %s', url => {
            expect(invalidRemoteUrl(url)).toBeUndefined();
        });

        it.each([
            'file:///etc/passwd', 'ftp://example.com/a.png', 'javascript:alert(1)', 'no es una url',
            'https://user:pass@example.com/a.png', 'http://example.com:27017/', 'http://example.com:9614/a.png',
        ])('rechaza %s', url => {
            expect(invalidRemoteUrl(url)).toBeDefined();
        });
    });

    describe('downloadRemoteImage', () => {
        it('descarga la imagen conectándose a la IP que validó', async () => {
            fakeDns({'images.example.com': ['93.184.216.34']});
            const connections = fakeSite({'https://images.example.com/a.png': {status: 200, body: PNG, headers: {'content-type': 'image/png; charset=binary'}}});

            const {buffer, contentType} = await downloadRemoteImage('https://images.example.com/a.png', {maxBytes: MAX});

            expect(buffer.equals(PNG)).toBe(true);
            expect(contentType).toBe('image/png');
            expect(connections).toEqual([{url: 'https://images.example.com/a.png', address: '93.184.216.34'}]);
        });

        it.each([
            ['un host que resuelve a la red interna', 'https://internal.example.com/a.png'],
            ['un host con alguna IP interna entre varias', 'https://mixed.example.com/a.png'],
            ['una IP interna escrita en la URL', 'http://169.254.169.254/latest/meta-data'],
            ['localhost', 'http://localhost/a.png'],
            ['una IPv6 loopback', 'http://[::1]/a.png'],
        ])('no se conecta a %s', async (_, url) => {
            fakeDns({
                'internal.example.com': ['10.0.0.5'],
                'mixed.example.com': ['93.184.216.34', '127.0.0.1'],
                'localhost': ['127.0.0.1'],
            });
            const connections = fakeSite({});

            await expect(downloadRemoteImage(url, {maxBytes: MAX})).rejects.toThrow(/dirección interna/);
            expect(connections).toHaveLength(0);
        });

        it('sigue una redirección a otro sitio público', async () => {
            fakeDns({'a.example.com': ['93.184.216.34'], 'cdn.example.com': ['93.184.216.35']});
            fakeSite({
                'https://a.example.com/img': {status: 302, headers: {location: 'https://cdn.example.com/real.png'}},
                'https://cdn.example.com/real.png': {status: 200, body: PNG},
            });

            const {buffer} = await downloadRemoteImage('https://a.example.com/img', {maxBytes: MAX});
            expect(buffer.equals(PNG)).toBe(true);
        });

        it('no sigue una redirección a la red interna', async () => {
            fakeDns({'a.example.com': ['93.184.216.34']});
            const connections = fakeSite({'https://a.example.com/img': {status: 301, headers: {location: 'http://127.0.0.1/admin'}}});

            await expect(downloadRemoteImage('https://a.example.com/img', {maxBytes: MAX})).rejects.toThrow(/dirección interna/);
            expect(connections).toHaveLength(1);
        });

        it('corta después de demasiadas redirecciones', async () => {
            fakeDns({'loop.example.com': ['93.184.216.34']});
            fakeSite({'https://loop.example.com/a': {status: 302, headers: {location: '/a'}}});

            await expect(downloadRemoteImage('https://loop.example.com/a', {maxBytes: MAX, maxRedirects: 2}))
                .rejects.toThrow(/redirige demasiadas veces/);
        });

        it('rechaza una imagen más grande que el máximo, por el content-length o por lo que llega', async () => {
            fakeDns({'big.example.com': ['93.184.216.34']});
            fakeSite({
                'https://big.example.com/declared.png': {status: 200, body: PNG, headers: {'content-length': String(MAX + 1)}},
                'https://big.example.com/streamed.png': {status: 200, body: Buffer.alloc(MAX + 1)},
            });

            await expect(downloadRemoteImage('https://big.example.com/declared.png', {maxBytes: MAX})).rejects.toThrow(RemoteImageError);
            await expect(downloadRemoteImage('https://big.example.com/streamed.png', {maxBytes: MAX})).rejects.toThrow(/supera el máximo/);
        });

        it('informa el status si el sitio no devuelve la imagen', async () => {
            fakeDns({'a.example.com': ['93.184.216.34']});
            fakeSite({'https://a.example.com/404.png': {status: 404}});

            await expect(downloadRemoteImage('https://a.example.com/404.png', {maxBytes: MAX})).rejects.toThrow(/respondió 404/);
        });

        it('informa si el host no existe', async () => {
            fakeDns({});
            await expect(downloadRemoteImage('https://nope.example.com/a.png', {maxBytes: MAX})).rejects.toThrow(/No se encontró/);
        });
    });
});

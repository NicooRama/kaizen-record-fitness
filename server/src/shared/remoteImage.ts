import {lookup as dnsLookup, LookupAddress} from "dns";
import http, {IncomingMessage} from "http";
import https from "https";
import {BlockList, isIP} from "net";

/**
 * Descarga una imagen de cualquier sitio público para subirla al storage.
 *
 * La descarga la hace este server (y no el storage) para poder controlar a dónde
 * se conecta: solo a IPs públicas, por los puertos web y con tamaño y tiempo
 * acotados. Así nadie puede usar "subir por URL" para que el server le pida algo
 * a la red interna (Mongo, el storage, el metadata del proveedor de nube). La IP
 * se resuelve y se valida una vez, y la conexión va a esa misma IP: un DNS que
 * cambie de respuesta entre la validación y la conexión no la saltea.
 */

export class RemoteImageError extends Error {
}

export interface RemoteImageOptions {
    maxBytes: number;
    timeoutMs?: number;
    maxRedirects?: number;
}

const DEFAULT_TIMEOUT_MS = 15_000;
const DEFAULT_MAX_REDIRECTS = 3;
const ALLOWED_PORTS = ['', '80', '443'];

/* Rangos que no son internet público: privados, loopback, link-local (metadata de la nube), CGNAT, multicast, reservados. */
const blocked = new BlockList();
[
    ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16],
    ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15],
    ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 4], ['240.0.0.0', 4],
].forEach(([network, prefix]) => blocked.addSubnet(network as string, prefix as number, 'ipv4'));
[
    ['::', 128], ['::1', 128], ['fc00::', 7], ['fe80::', 10], ['ff00::', 8], ['2001:db8::', 32], ['64:ff9b::', 96], ['100::', 64],
].forEach(([network, prefix]) => blocked.addSubnet(network as string, prefix as number, 'ipv6'));

/** Si la IP es de internet público. Las IPv4 escritas como IPv6 (`::ffff:10.0.0.1`) se miran como IPv4. */
export const isPublicAddress = (address: string): boolean => {
    const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/i.exec(address);
    if (mapped) return isPublicAddress(mapped[1]);
    const family = isIP(address);
    if (!family) return false;
    return !blocked.check(address, family === 4 ? 'ipv4' : 'ipv6');
};

/** Devuelve el motivo por el que no se puede descargar esa URL, o `undefined` si se puede intentar. */
export const invalidRemoteUrl = (url: string): string | undefined => {
    let parsed: URL;
    try {
        parsed = new URL(url);
    } catch {
        return 'La URL no es válida';
    }
    if (!['http:', 'https:'].includes(parsed.protocol)) {
        return 'La URL tiene que empezar con http:// o https://';
    }
    if (parsed.username || parsed.password) {
        return 'La URL no puede llevar usuario ni contraseña';
    }
    if (!ALLOWED_PORTS.includes(parsed.port)) {
        return 'La URL tiene que usar el puerto web estándar';
    }
    return undefined;
};

const resolvePublicAddress = (hostname: string): Promise<LookupAddress> => {
    const host = hostname.replace(/^\[|\]$/g, '');
    if (isIP(host)) {
        return isPublicAddress(host)
            ? Promise.resolve({address: host, family: isIP(host)})
            : Promise.reject(new RemoteImageError('La URL apunta a una dirección interna'));
    }
    return new Promise((resolve, reject) => {
        dnsLookup(host, {all: true}, (error, addresses) => {
            if (error || !addresses?.length) {
                return reject(new RemoteImageError('No se encontró el sitio de la URL'));
            }
            /* Si alguna de las IPs es interna se rechaza: no se sabe a cuál de todas conectaría. */
            if (addresses.some(({address}) => !isPublicAddress(address))) {
                return reject(new RemoteImageError('La URL apunta a una dirección interna'));
            }
            resolve(addresses[0]);
        });
    });
};

const get = (url: URL, address: LookupAddress, timeoutMs: number): Promise<IncomingMessage> => new Promise((resolve, reject) => {
    const client = url.protocol === 'https:' ? https : http;
    const request = client.get(url, {
        /* La conexión va a la IP ya validada; el hostname se sigue usando para el TLS y el Host. */
        lookup: ((hostname: string, options: any, callback: any) => options?.all
            ? callback(null, [address])
            : callback(null, address.address, address.family)) as any,
        headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; KaizenRecord/1.0)',
            'Accept': 'image/png,image/jpeg,image/webp,image/gif,image/*;q=0.8',
        },
        timeout: timeoutMs,
    }, resolve);
    request.on('timeout', () => request.destroy(new RemoteImageError('El sitio tardó demasiado en responder')));
    request.on('error', error => reject(error instanceof RemoteImageError ? error : new RemoteImageError('No se pudo descargar la imagen de esa URL')));
});

const readBody = (response: IncomingMessage, maxBytes: number, timeoutMs: number): Promise<Buffer> => new Promise((resolve, reject) => {
    const declared = Number(response.headers['content-length']);
    if (declared > maxBytes) {
        response.destroy();
        return reject(new RemoteImageError(`La imagen supera el máximo de ${maxBytes / 1024 / 1024} MB`));
    }
    const chunks: Buffer[] = [];
    let size = 0;
    const timer = setTimeout(() => response.destroy(new RemoteImageError('La descarga tardó demasiado')), timeoutMs);
    response.on('data', (chunk: Buffer) => {
        size += chunk.length;
        if (size > maxBytes) {
            response.destroy(new RemoteImageError(`La imagen supera el máximo de ${maxBytes / 1024 / 1024} MB`));
            return;
        }
        chunks.push(chunk);
    });
    response.on('end', () => {
        clearTimeout(timer);
        resolve(Buffer.concat(chunks));
    });
    response.on('error', error => {
        clearTimeout(timer);
        reject(error instanceof RemoteImageError ? error : new RemoteImageError('Se cortó la descarga de la imagen'));
    });
    response.on('close', () => clearTimeout(timer));
});

/**
 * Descarga la URL siguiendo hasta `maxRedirects` redirecciones, cada una validada
 * de nuevo. Devuelve el contenido y el content-type que declaró el sitio; si es
 * una imagen válida lo decide quien llama (por la firma del archivo).
 */
export const downloadRemoteImage = async (url: string, options: RemoteImageOptions): Promise<{ buffer: Buffer, contentType?: string }> => {
    const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    let current = url;
    for (let redirects = 0; ; redirects++) {
        const reason = invalidRemoteUrl(current);
        if (reason) throw new RemoteImageError(reason);
        const parsed = new URL(current);
        const address = await resolvePublicAddress(parsed.hostname);
        const response = await get(parsed, address, timeoutMs);
        const status = response.statusCode || 0;

        if (status >= 300 && status < 400 && response.headers.location) {
            response.resume();
            if (redirects >= (options.maxRedirects ?? DEFAULT_MAX_REDIRECTS)) {
                throw new RemoteImageError('La URL redirige demasiadas veces');
            }
            current = new URL(response.headers.location, parsed).toString();
            continue;
        }
        if (status < 200 || status >= 300) {
            response.resume();
            throw new RemoteImageError(`El sitio respondió ${status} al pedir la imagen`);
        }
        const buffer = await readBody(response, options.maxBytes, timeoutMs);
        return {buffer, contentType: response.headers['content-type']?.split(';')[0].trim().toLowerCase()};
    }
};

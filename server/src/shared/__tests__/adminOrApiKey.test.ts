import jwt from "jsonwebtoken";

const ADMIN = '620ae1ceaba8d46c431aacea';
const OTHER = '620ae1ceaba8d46c431aaceb';

/** La config se lee al importar: cada test arma el entorno y carga el módulo de cero. */
const load = () => {
    process.env.JWT_SECRET = 'secret';
    process.env.X_API_KEY = 'api-key';
    process.env.ADMIN_USER_IDS = ` ${ADMIN} ,otro`;
    let middlewares: typeof import("../user.middlewares");
    jest.isolateModules(() => {
        middlewares = require("../user.middlewares");
    });
    return middlewares!;
};

const run = (headers: Record<string, string>) => new Promise<unknown>(resolve => {
    const {adminOrApiKey} = load();
    const req: any = {headers, header: (name: string) => headers[name] || headers[name.toLowerCase()]};
    adminOrApiKey(req, {} as any, (error?: unknown) => resolve(error ?? 'ok'));
});

const tokenFor = (_id: string) => `Bearer ${jwt.sign({_id, username: 'x'}, 'secret')}`;

describe('adminOrApiKey', () => {
    it('deja pasar con la API key (scripts)', async () => {
        expect(await run({'x-api-key': 'api-key'})).toBe('ok');
    });

    it('deja pasar a un usuario de ADMIN_USER_IDS', async () => {
        expect(await run({Authorization: tokenFor(ADMIN)})).toBe('ok');
    });

    it('rechaza a un usuario logueado que no es admin', async () => {
        expect(await run({Authorization: tokenFor(OTHER)})).toMatchObject({status: 403});
    });

    it('rechaza sin token ni API key', async () => {
        expect(await run({})).toMatchObject({status: 401});
    });

    it('isAdminUser lee la lista separada por comas, sin espacios', () => {
        const {isAdminUser} = load();
        expect(isAdminUser(ADMIN)).toBe(true);
        expect(isAdminUser('otro')).toBe(true);
        expect(isAdminUser(OTHER)).toBe(false);
        expect(isAdminUser(undefined)).toBe(false);
    });
});

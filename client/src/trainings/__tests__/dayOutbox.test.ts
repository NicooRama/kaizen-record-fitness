import {createDayOutbox, Outbox, OutboxStorage} from "../dayOutbox";
import {trainingExample} from "../training.examples";
import {TrainingDay} from "../training.interface";

const memoryStorage = (initial: Outbox = {}): OutboxStorage & { data: () => Outbox } => {
    let data = initial;
    return {
        read: async () => structuredCloneSafe(data),
        write: async outbox => {
            data = structuredCloneSafe(outbox);
        },
        data: () => data,
    };
};

const structuredCloneSafe = <T>(value: T): T => JSON.parse(JSON.stringify(value));

const networkError = () => Object.assign(new Error('Network Error'), {isAxiosError: true, code: 'ERR_NETWORK'});
const badRequest = () => Object.assign(new Error('400'), {isAxiosError: true, response: {status: 400}});

const day = (label: string): TrainingDay => ({...trainingExample.days[0], _id: label});

const setOnline = (online: boolean) => Object.defineProperty(window.navigator, 'onLine', {value: online, configurable: true});

describe('dayOutbox', () => {
    let clock = 1000;
    const now = () => ++clock;

    beforeEach(() => setOnline(true));

    it('con conexión manda el día y no deja nada en la cola', async () => {
        const storage = memoryStorage();
        const send = jest.fn().mockResolvedValue({});
        const outbox = createDayOutbox({storage, send, currentUser: () => 'u1', now});

        await expect(outbox.save('t1', 2, day('a'))).resolves.toBe('saved');
        expect(send).toHaveBeenCalledWith('t1', 2, day('a'));
        expect(storage.data()).toEqual({});
        expect(outbox.getCount()).toBe(0);
    });

    it('sin señal deja el día en la cola y lo manda al sincronizar', async () => {
        const storage = memoryStorage();
        const send = jest.fn().mockRejectedValueOnce(networkError()).mockResolvedValue({});
        const onSynced = jest.fn();
        const outbox = createDayOutbox({storage, send, currentUser: () => 'u1', onSynced, now});

        await expect(outbox.save('t1', 0, day('a'))).resolves.toBe('queued');
        expect(outbox.getCount()).toBe(1);

        await expect(outbox.sync()).resolves.toBe(1);
        expect(onSynced).toHaveBeenCalledWith([expect.objectContaining({trainingId: 't1', dayIndex: 0})]);
        expect(outbox.getCount()).toBe(0);
    });

    it('offline no intenta mandar y por día guarda solo la última versión', async () => {
        setOnline(false);
        const storage = memoryStorage();
        const send = jest.fn();
        const outbox = createDayOutbox({storage, send, currentUser: () => 'u1', now});

        await outbox.save('t1', 0, day('v1'));
        await outbox.save('t1', 0, day('v2'));
        await outbox.save('t1', 1, day('otro'));

        expect(send).not.toHaveBeenCalled();
        expect(outbox.getCount()).toBe(2);
        expect(storage.data()['t1:0'].day._id).toBe('v2');

        setOnline(true);
        send.mockResolvedValue({});
        await outbox.sync();
        expect(send.mock.calls.map(([, dayIndex, sent]) => [dayIndex, sent._id])).toEqual([[0, 'v2'], [1, 'otro']]);
    });

    it('si el server rechaza el día lo descarta y tira el error', async () => {
        const storage = memoryStorage();
        const outbox = createDayOutbox({storage, send: jest.fn().mockRejectedValue(badRequest()), currentUser: () => 'u1', now});

        await expect(outbox.save('t1', 0, day('a'))).rejects.toMatchObject({response: {status: 400}});
        expect(storage.data()).toEqual({});
    });

    it('con la sesión vencida (401) el día queda en la cola para mandarlo al volver a entrar', async () => {
        const storage = memoryStorage();
        const unauthorized = Object.assign(new Error('401'), {isAxiosError: true, response: {status: 401}});
        const outbox = createDayOutbox({storage, send: jest.fn().mockRejectedValue(unauthorized), currentUser: () => 'u1', now});

        await expect(outbox.save('t1', 0, day('a'))).resolves.toBe('queued');
        expect(Object.keys(storage.data())).toEqual(['t1:0']);
    });

    it('al sincronizar, lo rechazado se descarta y avisa; sin señal frena', async () => {
        const storage = memoryStorage({
            't1:0': {userId: 'u1', trainingId: 't1', dayIndex: 0, day: day('a'), queuedAt: 1},
            't1:1': {userId: 'u1', trainingId: 't1', dayIndex: 1, day: day('b'), queuedAt: 2},
            't1:2': {userId: 'u1', trainingId: 't1', dayIndex: 2, day: day('c'), queuedAt: 3},
        });
        const send = jest.fn()
            .mockRejectedValueOnce(badRequest())
            .mockRejectedValueOnce(networkError());
        const onDropped = jest.fn();
        const outbox = createDayOutbox({storage, send, currentUser: () => 'u1', onDropped, now});

        await expect(outbox.sync()).resolves.toBe(0);
        expect(onDropped).toHaveBeenCalledWith(expect.objectContaining({dayIndex: 0}), expect.anything());
        expect(send).toHaveBeenCalledTimes(2);
        expect(Object.keys(storage.data())).toEqual(['t1:1', 't1:2']);
    });

    it('cada usuario manda y ve solo lo suyo', async () => {
        const storage = memoryStorage({
            't1:0': {userId: 'otro', trainingId: 't1', dayIndex: 0, day: day('a'), queuedAt: 1},
        });
        const send = jest.fn().mockResolvedValue({});
        const outbox = createDayOutbox({storage, send, currentUser: () => 'u1', now});

        await outbox.sync();
        expect(send).not.toHaveBeenCalled();
        expect(await outbox.pending()).toEqual([]);
    });

    it('apply pone los días sin mandar sobre lo que trajo el server', async () => {
        const storage = memoryStorage({
            [`${trainingExample._id}:1`]: {userId: 'u1', trainingId: trainingExample._id as string, dayIndex: 1, day: day('local'), queuedAt: 1},
            [`${trainingExample._id}:99`]: {userId: 'u1', trainingId: trainingExample._id as string, dayIndex: 99, day: day('fuera'), queuedAt: 2},
        });
        const outbox = createDayOutbox({storage, send: jest.fn(), currentUser: () => 'u1', now});

        const applied = await outbox.apply(trainingExample);
        expect(applied.days[1]._id).toBe('local');
        expect(applied.days).toHaveLength(trainingExample.days.length);
        expect(applied.days[0]).toBe(trainingExample.days[0]);
    });

    it('una versión nueva guardada mientras se mandaba la vieja no se borra de la cola', async () => {
        setOnline(true);
        const storage = memoryStorage();
        let release: () => void = () => undefined;
        const send = jest.fn()
            .mockImplementationOnce(() => Promise.reject(networkError()))
            .mockImplementationOnce(() => new Promise<void>(resolve => release = resolve))
            .mockResolvedValue({});
        const outbox = createDayOutbox({storage, send, currentUser: () => 'u1', now});

        await outbox.save('t1', 0, day('v1'));
        const syncing = outbox.sync();
        const saving = outbox.save('t1', 0, day('v2'));
        await new Promise(resolve => setTimeout(resolve, 0));
        release();
        await syncing;
        await expect(saving).resolves.toBe('saved');
        expect(send.mock.calls.map(([, , sent]) => sent._id)).toEqual(['v1', 'v1', 'v2']);
        expect(storage.data()).toEqual({});
    });
});

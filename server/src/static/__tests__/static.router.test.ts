import {closeAll, createAgentWithApiKey, createLoggedAgent} from "../../test/appUtils";
import {StaticModel} from "../static.model";
import {app} from "../../app";
import request from 'supertest';

describe('static.router', () => {
    jest.setTimeout(60000);

    const agentWithApiKey = createAgentWithApiKey();
    const agent = request.agent(app);

    afterAll(async () => {
        await closeAll();
    });

    beforeEach(async () => {
        await StaticModel.deleteMany({});
    });

    afterEach(async () => {
        await StaticModel.deleteMany({});
    });

    describe('/fitness/api/statics', () => {
        describe('POST', () => {
            it('creates an static successfully', async () => {
                const res = await agentWithApiKey.post('/fitness/api/statics').send({
                    name: 'Almuerzo',
                    type: {
                        name: 'Comidas',
                        accessor: 'meals',
                    },
                    description: 'lorem ipsum',
                    order: 0,
                });
                expect(res.status).toBe(200);
                expect(res.body.data).toHaveProperty('name');
                expect(res.body.data).toHaveProperty('type');
                expect(res.body.data).toHaveProperty('description');
                expect(res.body.data).toHaveProperty('order');
            });

            it('throws error because api key wasn\'t specified', async () => {
                const res = await agent.post('/fitness/api/statics').send({
                    name: 'Gramos',
                    abbreviation: 'g'
                });
                expect(res.status).toBe(401);
            });
        });

        describe('POST con token', () => {
            const body = {name: 'Cena', type: {name: 'Comidas', accessor: 'meals'}};

            it('un admin (ADMIN_USER_IDS) puede crear', async () => {
                const res = await createLoggedAgent({userId: 'auth0|test-admin'}).post('/fitness/api/statics').send(body);
                expect(res.status).toBe(200);
            });

            it('un usuario que no es admin recibe 403', async () => {
                const res = await createLoggedAgent({userId: 'auth0|otro'}).post('/fitness/api/statics').send(body);
                expect(res.status).toBe(403);
            });
        });

        describe('GET', () => {
            it('returns list of statics successfully', async () => {
                await new StaticModel({
                    name: 'Almuerzo',
                    type: {
                        name: 'Comidas',
                        accessor: 'meals',
                    },
                    description: 'lorem ipsum',
                    order: 0,
                }).save();
                await new StaticModel({
                    name: 'Desayuno',
                    type: {
                        name: 'Comidas',
                        accessor: 'meals',
                    },
                    description: 'lorem ipsum',
                    order: 1,
                }).save();

                const res = await agent.get('/fitness/api/statics').send();
                expect(res.status).toBe(200);
                expect(res.body).toHaveLength(2);
            })
        });
    });

    describe('/fitness/api/statics/:id', () => {
        describe('GET', () => {
            it('returns an static successfully', async () => {
                const staticc = await new StaticModel({
                    name: 'Almuerzo',
                    type: {
                        name: 'Comidas',
                        accessor: 'meals',
                    },
                    description: 'lorem ipsum',
                    order: 0,
                }).save();
                const res = await agent.get(`/fitness/api/statics/${staticc._id.toString()}`);
                expect(res.status).toBe(200);
                expect(res.body).toHaveProperty('name');
                expect(res.body).toHaveProperty('type');
                expect(res.body).toHaveProperty('description');
                expect(res.body).toHaveProperty('order');
            })
        });

        describe('PATCH', () => {
            it('modifies an static successfully', async () => {
                const staticc = await new StaticModel({
                    name: 'Almuerzo',
                    type: {
                        name: 'Comidas',
                        accessor: 'meals',
                    },
                    description: 'lorem ipsum',
                    order: 0,
                }).save();
                const res = await agentWithApiKey.patch(`/fitness/api/statics/${staticc._id.toString()}`).send({name: 'Foo'});
                expect(res.status).toBe(200);
                expect(res.body.data).toHaveProperty('name', 'Foo')
            });

            it('throws error because api key wasn\'t specified', async () => {
                const staticc = await new StaticModel({
                    name: 'Almuerzo',
                    type: {
                        name: 'Comidas',
                        accessor: 'meals',
                    },
                    description: 'lorem ipsum',
                    order: 0,
                }).save();
                const res = await agent.patch(`/fitness/api/statics/${staticc._id.toString()}`).send({name: 'Foo'});
                expect(res.status).toBe(401);
            });
        });

        describe('DELETE', () => {
            it('deletes an static successfully', async () => {
                const staticc = await new StaticModel({
                    name: 'Almuerzo',
                    type: {
                        name: 'Comidas',
                        accessor: 'meals',
                    },
                    description: 'lorem ipsum',
                    order: 0,
                }).save();
                const res = await agentWithApiKey.delete(`/fitness/api/statics/${staticc._id.toString()}`).send();
                expect(res.status).toBe(200);
            });

            it('throws error because api key wasn\'t specified', async () => {
                const staticc = await new StaticModel({
                    name: 'Almuerzo',
                    type: {
                        name: 'Comidas',
                        accessor: 'meals',
                    },
                    description: 'lorem ipsum',
                    order: 0,
                }).save();
                const res = await agent.delete(`/fitness/api/statics/${staticc._id.toString()}`).send();
                expect(res.status).toBe(401);
            });
        });
    })
})

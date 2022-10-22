import {closeAll, createAgentWithApiKey} from "../../test/appUtils";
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

    describe('/api/statics', () => {
        describe('POST', () => {
            it('creates an static successfully', async () => {
                const res = await agentWithApiKey.post('/api/statics').send({
                    name: 'Almuerzo',
                    type: {
                        name: 'Comidas',
                        accessor: 'meals',
                    },
                    description: 'lorem ipsum',
                    features: [
                        {
                            title: 'Foo',
                            details: 'Bar'
                        }
                    ],
                    order: 0,
                });
                expect(res.status).toBe(200);
                expect(res.body.data).toHaveProperty('name');
                expect(res.body.data).toHaveProperty('type');
                expect(res.body.data).toHaveProperty('description');
                expect(res.body.data).toHaveProperty('features');
                expect(res.body.data).toHaveProperty('order');
            });

            it('throws error because api key wasn\'t specified', async () => {
                const res = await agent.post('/api/statics').send({
                    name: 'Gramos',
                    abbreviation: 'g'
                });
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
                    features: [
                        {
                            title: 'Foo',
                            details: 'Bar'
                        }
                    ],
                    order: 0,
                }).save();
                await new StaticModel({
                    name: 'Desayuno',
                    type: {
                        name: 'Comidas',
                        accessor: 'meals',
                    },
                    description: 'lorem ipsum',
                    features: [
                        {
                            title: 'Foo',
                            details: 'Bar'
                        }
                    ],
                    order: 1,
                }).save();

                const res = await agent.get('/api/statics').send();
                expect(res.status).toBe(200);
                expect(res.body).toHaveLength(2);
            })
        });
    });

    describe('/api/statics/:id', () => {
        describe('GET', () => {
            it('returns an static successfully', async () => {
                const staticc = await new StaticModel({
                    name: 'Almuerzo',
                    type: {
                        name: 'Comidas',
                        accessor: 'meals',
                    },
                    description: 'lorem ipsum',
                    features: [
                        {
                            title: 'Foo',
                            details: 'Bar'
                        }
                    ],
                    order: 0,
                }).save();
                const res = await agent.get(`/api/statics/${staticc._id.toString()}`);
                expect(res.status).toBe(200);
                expect(res.body).toHaveProperty('name');
                expect(res.body).toHaveProperty('type');
                expect(res.body).toHaveProperty('description');
                expect(res.body).toHaveProperty('features');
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
                    features: [
                        {
                            title: 'Foo',
                            details: 'Bar'
                        }
                    ],
                    order: 0,
                }).save();
                const res = await agentWithApiKey.patch(`/api/statics/${staticc._id.toString()}`).send({name: 'Foo'});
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
                    features: [
                        {
                            title: 'Foo',
                            details: 'Bar'
                        }
                    ],
                    order: 0,
                }).save();
                const res = await agent.patch(`/api/statics/${staticc._id.toString()}`).send({name: 'Foo'});
                expect(res.status).toBe(403);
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
                    features: [
                        {
                            title: 'Foo',
                            details: 'Bar'
                        }
                    ],
                    order: 0,
                }).save();
                const res = await agentWithApiKey.delete(`/api/statics/${staticc._id.toString()}`).send();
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
                    features: [
                        {
                            title: 'Foo',
                            details: 'Bar'
                        }
                    ],
                    order: 0,
                }).save();
                const res = await agent.delete(`/api/statics/${staticc._id.toString()}`).send();
                expect(res.status).toBe(403);
            });
        });
    })
})

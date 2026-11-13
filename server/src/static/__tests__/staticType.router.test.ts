import {closeAll, createAgentWithApiKey} from "../../test/appUtils";
import {StaticTypeModel} from "../staticType.model";
import {app} from "../../app";
import request from 'supertest';

describe('staticType.router', () => {
    jest.setTimeout(60000);

    const agentWithApiKey = createAgentWithApiKey();
    const agent = request.agent(app);

    afterAll(async () => {
        await closeAll();
    });

    beforeEach(async () => {
        await StaticTypeModel.deleteMany({});
    });

    afterEach(async () => {
        await StaticTypeModel.deleteMany({});
    });

    describe('/fitness/api/static-types', () => {
        describe('POST', () => {
            it('creates an staticType successfully', async () => {
                const res = await agentWithApiKey.post('/fitness/api/static-types').send({
                    name: 'Foo',
                    accessor: 'foo',
                    description: 'Foo bar',
                });
                expect(res.status).toBe(200);
                expect(res.body.data).toHaveProperty('name');
                expect(res.body.data).toHaveProperty('accessor');
                expect(res.body.data).toHaveProperty('description');
            });

            it('throws error because api key wasn\'t specified', async () => {
                const res = await agent.post('/fitness/api/static-types').send({
                    name: 'Foo',
                    accessor: 'foo',
                    description: 'Foo bar',
                });
                expect(res.status).toBe(401);
            });
        });

        describe('GET', () => {
            it('returns list of static-types successfully', async () => {
                await new StaticTypeModel({
                    name: 'Foo',
                    accessor: 'foo',
                    description: 'Foo bar',
                }).save();
                await new StaticTypeModel({
                    name: 'Bar',
                    accessor: 'bar',
                    description: 'Bar foo',
                }).save();

                const res = await agent.get('/fitness/api/static-types').send();
                expect(res.status).toBe(200);
                expect(res.body).toHaveLength(2);
            })
        });
    });

    describe('/fitness/api/static-types/:id', () => {
        describe('GET', () => {
            it('returns an staticType successfully', async () => {
                const staticType = await new StaticTypeModel({
                    name: 'Foo',
                    accessor: 'foo',
                    description: 'Foo bar',
                }).save();
                const res = await agent.get(`/fitness/api/static-types/${staticType._id.toString()}`);
                expect(res.status).toBe(200);
                expect(res.body).toHaveProperty('name');
                expect(res.body).toHaveProperty('accessor');
                expect(res.body).toHaveProperty('description');
            })
        });

        describe('PATCH', () => {
            it('modifies an staticType successfully', async () => {
                const staticType = await new StaticTypeModel({
                    name: 'Foo',
                    accessor: 'foo',
                    description: 'Foo bar',
                }).save();
                const res = await agentWithApiKey.patch(`/fitness/api/static-types/${staticType._id.toString()}`).send({name: 'Barcito'});
                expect(res.status).toBe(200);
                expect(res.body.data).toHaveProperty('name', 'Barcito')
            });

            it('throws error because api key wasn\'t specified', async () => {
                const staticType = await new StaticTypeModel({
                    name: 'Foo',
                    accessor: 'foo',
                    description: 'Foo bar',
                }).save();
                const res = await agent.patch(`/fitness/api/static-types/${staticType._id.toString()}`).send({name: 'Foo'});
                expect(res.status).toBe(401);
            });
        });

        describe('DELETE', () => {
            it('deletes an staticType successfully', async () => {
                const staticType = await new StaticTypeModel({
                    name: 'Foo',
                    accessor: 'foo',
                    description: 'Foo bar',
                }).save();
                const res = await agentWithApiKey.delete(`/fitness/api/static-types/${staticType._id.toString()}`).send();
                expect(res.status).toBe(200);
            });

            it('throws error because api key wasn\'t specified', async () => {
                const staticType = await new StaticTypeModel({
                    name: 'Foo',
                    accessor: 'foo',
                    description: 'Foo bar',
                }).save();
                const res = await agent.delete(`/fitness/api/static-types/${staticType._id.toString()}`).send();
                expect(res.status).toBe(401);
            });
        });
    })
})

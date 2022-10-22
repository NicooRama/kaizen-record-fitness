import {checkStaticExists, staticValidationSchema} from "../static.validation";
import {connectToMongo} from "../../core/mongo";
import {closeAll} from "../../test/appUtils";
import {bodyError, Invalid} from "@consus/node-core";
import {StaticModel} from "../static.model";

describe('static.validation', () => {
    jest.setTimeout(60000);

    describe('schema', () => {
        it('validates a static successfully', async () => {
            const staticc = {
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
            };
            const result = staticValidationSchema(true).validate(staticc);
            expect(result).not.toHaveProperty('error');
        });

        it('validates a static fails because name wasn\'t specified', async () => {
            const staticc = {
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
            };
            const result = staticValidationSchema(true).validate(staticc);
            expect(result).toHaveProperty('error');
            expect(result.error.details[0]).toHaveProperty('path', [ 'name' ]);
            expect(result.error.details[0]).toHaveProperty('message', '"name" is required');
        });
    });

    describe('checkStaticExists', () => {
        beforeAll(() => {
            connectToMongo();
        })

        afterAll(async () => {
            await closeAll();
        });

        beforeEach(async () => {
            await StaticModel.deleteMany({});
        });

        afterEach(async () => {
            await StaticModel.deleteMany({});
        });

        const error = bodyError(new Invalid('name', 'is already in use'));

        describe('creation', () => {
            it('validates a name that isn\'t in db successfully', async () => {
                const next = jest.fn();
                const req: any = {
                    body: {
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
                    }
                };
                await checkStaticExists(req, null, next);
                expect(next).toHaveBeenCalledWith();
            });

            it('throws error because the name is in db', async () => {
                const next = jest.fn();

                const req: any = { body: {
                        name: 'Almuerzo',
                        type: {
                            name: 'Comidas',
                            accessor: 'meals',
                        },
                    } };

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

                await checkStaticExists(req, null, next);
                expect(next).toHaveBeenCalledWith(error);
            })
        });

        describe('edition', () => {
            it('validates a name that isn\'t in db successfully', async () => {
                const next = jest.fn();
                const createdStatic = await new StaticModel({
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
                const req: any = {
                    body: { name: 'Almuerzo' },
                    params: { id: createdStatic.id},
                };
                await checkStaticExists(req, null, next);
                expect(next).toHaveBeenCalledWith();
            });

            it('throw error because the name is in db', async () => {
                const next = jest.fn();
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
                }).save()
                const createdStatic = await new StaticModel({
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
                    order: 0,
                }).save();
                const req: any = {
                    body: { name: 'Almuerzo' },
                    params: { id: createdStatic.id},
                };
                await checkStaticExists(req, null, next);
                expect(next).toHaveBeenCalledWith(error);
            });
        })
    });
});

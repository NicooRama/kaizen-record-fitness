import {
    checkStaticTypeNameExists,
    staticTypeValidationSchema,
    validateUniqueStaticTypeAccessor
} from "../staticType.validation";
import {connectToMongo} from "../../core/mongo";
import {closeAll} from "../../test/appUtils";
import {bodyError, Invalid} from "@consus/node-core";
import {StaticTypeModel} from "../staticType.model";

describe('staticType.validation', () => {
    jest.setTimeout(60000);

    describe('schema', () => {
        it('validates a static type successfully', async () => {
            const staticType = {
                name: 'Foo',
                accessor: 'foo',
                description: 'Foo bar',
            };
            const result = staticTypeValidationSchema(true).validate(staticType);
            expect(result).not.toHaveProperty('error');
        });

        it('validates a static type fails because name wasn\'t specified', async () => {
            const staticType = {
                accessor: 'foo',
                description: 'Foo bar',
            };
            const result = staticTypeValidationSchema(true).validate(staticType);
            expect(result).toHaveProperty('error');
            expect(result.error.details[0]).toHaveProperty('path', [ 'name' ]);
            expect(result.error.details[0]).toHaveProperty('message', '"name" is required');
        })
    });

    describe('Unique validations', () => {
        beforeAll(() => {
            connectToMongo();
        })

        afterAll(async () => {
            await closeAll();
        });

        beforeEach(async () => {
            await StaticTypeModel.deleteMany({});
        });

        afterEach(async () => {
            await StaticTypeModel.deleteMany({});
        });

        describe('checkStaticTypeNameExists', () => {
            const error = bodyError(new Invalid('name', 'is already in use'));

            describe('creation', () => {
                it('validates a name that isn\'t in db successfully', async () => {
                    const next = jest.fn();
                    const req: any = {
                        body: {
                            name: 'Comidas'
                        }
                    };
                    await checkStaticTypeNameExists(req, null, next);
                    expect(next).toHaveBeenCalledWith();
                });

                it('throws error because the name is in db', async () => {
                    const next = jest.fn();

                    const req: any = { body: { name: 'Comidas' } };

                    await new StaticTypeModel({
                        name: 'Comidas',
                    }).save();

                    await checkStaticTypeNameExists(req, null, next);
                    expect(next).toHaveBeenCalledWith(error);
                })
            });

            describe('edition', () => {
                it('validates a accessor that isn\'t in db successfully', async () => {
                    const next = jest.fn();
                    const createdStaticType = await new StaticTypeModel({
                        name: 'Comidas',
                    }).save();
                    const req: any = {
                        body: { name: 'Comidas' },
                        params: { id: createdStaticType.id},
                    };
                    await checkStaticTypeNameExists(req, null, next);
                    expect(next).toHaveBeenCalledWith();
                });

                it('throw error because the accessor is in db', async () => {
                    const next = jest.fn();
                    await new StaticTypeModel({
                        name: 'Comidas',
                    }).save()
                    const createdStaticType = await new StaticTypeModel({
                        name: 'Tags',
                    }).save();
                    const req: any = {
                        body: { name: 'Comidas' },
                        params: { id: createdStaticType.id},
                    };
                    await checkStaticTypeNameExists(req, null, next);
                    expect(next).toHaveBeenCalledWith(error);
                });
            })
        });

        describe('validateUniqueStaticTypeAccessor', () => {
            const error = bodyError(new Invalid('accessor', 'is already in use'));

            describe('creation', () => {
                it('validates a name that isn\'t in db successfully', async () => {
                    const next = jest.fn();
                    const req: any = {
                        body: {
                            accessor: 'meals'
                        }
                    };
                    await validateUniqueStaticTypeAccessor(req, null, next);
                    expect(next).toHaveBeenCalledWith();
                });

                it('throws error because the name is in db', async () => {
                    const next = jest.fn();

                    const req: any = { body: { accessor: 'meals' } };

                    await new StaticTypeModel({
                        accessor: 'meals',
                    }).save();

                    await validateUniqueStaticTypeAccessor(req, null, next);
                    expect(next).toHaveBeenCalledWith(error);
                })
            });

            describe('edition', () => {
                it('validates a accessor that isn\'t in db successfully', async () => {
                    const next = jest.fn();
                    const createdStaticType = await new StaticTypeModel({
                        accessor: 'meals',
                    }).save();
                    const req: any = {
                        body: { accessor: 'meals' },
                        params: { id: createdStaticType.id},
                    };
                    await validateUniqueStaticTypeAccessor(req, null, next);
                    expect(next).toHaveBeenCalledWith();
                });

                it('throw error because the accessor is in db', async () => {
                    const next = jest.fn();
                    await new StaticTypeModel({
                        accessor: 'meals',
                    }).save()
                    const createdStaticType = await new StaticTypeModel({
                        accessor: 'tags',
                    }).save();
                    const req: any = {
                        body: { accessor: 'meals' },
                        params: { id: createdStaticType.id},
                    };
                    await validateUniqueStaticTypeAccessor(req, null, next);
                    expect(next).toHaveBeenCalledWith(error);
                });
            })
        });
    });
});

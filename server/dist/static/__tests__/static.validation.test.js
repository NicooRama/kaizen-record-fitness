"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const static_validation_1 = require("../static.validation");
const mongo_1 = require("../../core/mongo");
const appUtils_1 = require("../../test/appUtils");
const node_core_1 = require("@consus/node-core");
const static_model_1 = require("../static.model");
describe('static.validation', () => {
    jest.setTimeout(60000);
    describe('schema', () => {
        it('validates a static successfully', () => __awaiter(void 0, void 0, void 0, function* () {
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
            const result = (0, static_validation_1.staticValidationSchema)(true).validate(staticc);
            expect(result).not.toHaveProperty('error');
        }));
        it('validates a static fails because name wasn\'t specified', () => __awaiter(void 0, void 0, void 0, function* () {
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
            const result = (0, static_validation_1.staticValidationSchema)(true).validate(staticc);
            expect(result).toHaveProperty('error');
            expect(result.error.details[0]).toHaveProperty('path', ['name']);
            expect(result.error.details[0]).toHaveProperty('message', '"name" is required');
        }));
    });
    describe('checkStaticExists', () => {
        beforeAll(() => {
            (0, mongo_1.connectToMongo)();
        });
        afterAll(() => __awaiter(void 0, void 0, void 0, function* () {
            yield (0, appUtils_1.closeAll)();
        }));
        beforeEach(() => __awaiter(void 0, void 0, void 0, function* () {
            yield static_model_1.StaticModel.deleteMany({});
        }));
        afterEach(() => __awaiter(void 0, void 0, void 0, function* () {
            yield static_model_1.StaticModel.deleteMany({});
        }));
        const error = (0, node_core_1.bodyError)(new node_core_1.Invalid('name', 'is already in use'));
        describe('creation', () => {
            it('validates a name that isn\'t in db successfully', () => __awaiter(void 0, void 0, void 0, function* () {
                const next = jest.fn();
                const req = {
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
                yield (0, static_validation_1.checkStaticExists)(req, null, next);
                expect(next).toHaveBeenCalledWith();
            }));
            it('throws error because the name is in db', () => __awaiter(void 0, void 0, void 0, function* () {
                const next = jest.fn();
                const req = { body: {
                        name: 'Almuerzo',
                        type: {
                            name: 'Comidas',
                            accessor: 'meals',
                        },
                    } };
                yield new static_model_1.StaticModel({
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
                yield (0, static_validation_1.checkStaticExists)(req, null, next);
                expect(next).toHaveBeenCalledWith(error);
            }));
        });
        describe('edition', () => {
            it('validates a name that isn\'t in db successfully', () => __awaiter(void 0, void 0, void 0, function* () {
                const next = jest.fn();
                const createdStatic = yield new static_model_1.StaticModel({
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
                const req = {
                    body: { name: 'Almuerzo' },
                    params: { id: createdStatic.id },
                };
                yield (0, static_validation_1.checkStaticExists)(req, null, next);
                expect(next).toHaveBeenCalledWith();
            }));
            it('throw error because the name is in db', () => __awaiter(void 0, void 0, void 0, function* () {
                const next = jest.fn();
                yield new static_model_1.StaticModel({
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
                const createdStatic = yield new static_model_1.StaticModel({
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
                const req = {
                    body: { name: 'Almuerzo' },
                    params: { id: createdStatic.id },
                };
                yield (0, static_validation_1.checkStaticExists)(req, null, next);
                expect(next).toHaveBeenCalledWith(error);
            }));
        });
    });
});
//# sourceMappingURL=static.validation.test.js.map
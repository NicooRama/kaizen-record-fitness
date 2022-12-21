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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const appUtils_1 = require("../../test/appUtils");
const static_model_1 = require("../static.model");
const app_1 = require("../../app");
const supertest_1 = __importDefault(require("supertest"));
describe('static.router', () => {
    jest.setTimeout(60000);
    const agentWithApiKey = (0, appUtils_1.createAgentWithApiKey)();
    const agent = supertest_1.default.agent(app_1.app);
    afterAll(() => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, appUtils_1.closeAll)();
    }));
    beforeEach(() => __awaiter(void 0, void 0, void 0, function* () {
        yield static_model_1.StaticModel.deleteMany({});
    }));
    afterEach(() => __awaiter(void 0, void 0, void 0, function* () {
        yield static_model_1.StaticModel.deleteMany({});
    }));
    describe('/api/statics', () => {
        describe('POST', () => {
            it('creates an static successfully', () => __awaiter(void 0, void 0, void 0, function* () {
                const res = yield agentWithApiKey.post('/api/statics').send({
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
            }));
            it('throws error because api key wasn\'t specified', () => __awaiter(void 0, void 0, void 0, function* () {
                const res = yield agent.post('/api/statics').send({
                    name: 'Gramos',
                    abbreviation: 'g'
                });
                expect(res.status).toBe(403);
            }));
        });
        describe('GET', () => {
            it('returns list of statics successfully', () => __awaiter(void 0, void 0, void 0, function* () {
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
                yield new static_model_1.StaticModel({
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
                const res = yield agent.get('/api/statics').send();
                expect(res.status).toBe(200);
                expect(res.body).toHaveLength(2);
            }));
        });
    });
    describe('/api/statics/:id', () => {
        describe('GET', () => {
            it('returns an static successfully', () => __awaiter(void 0, void 0, void 0, function* () {
                const staticc = yield new static_model_1.StaticModel({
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
                const res = yield agent.get(`/api/statics/${staticc._id.toString()}`);
                expect(res.status).toBe(200);
                expect(res.body).toHaveProperty('name');
                expect(res.body).toHaveProperty('type');
                expect(res.body).toHaveProperty('description');
                expect(res.body).toHaveProperty('features');
                expect(res.body).toHaveProperty('order');
            }));
        });
        describe('PATCH', () => {
            it('modifies an static successfully', () => __awaiter(void 0, void 0, void 0, function* () {
                const staticc = yield new static_model_1.StaticModel({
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
                const res = yield agentWithApiKey.patch(`/api/statics/${staticc._id.toString()}`).send({ name: 'Foo' });
                expect(res.status).toBe(200);
                expect(res.body.data).toHaveProperty('name', 'Foo');
            }));
            it('throws error because api key wasn\'t specified', () => __awaiter(void 0, void 0, void 0, function* () {
                const staticc = yield new static_model_1.StaticModel({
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
                const res = yield agent.patch(`/api/statics/${staticc._id.toString()}`).send({ name: 'Foo' });
                expect(res.status).toBe(403);
            }));
        });
        describe('DELETE', () => {
            it('deletes an static successfully', () => __awaiter(void 0, void 0, void 0, function* () {
                const staticc = yield new static_model_1.StaticModel({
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
                const res = yield agentWithApiKey.delete(`/api/statics/${staticc._id.toString()}`).send();
                expect(res.status).toBe(200);
            }));
            it('throws error because api key wasn\'t specified', () => __awaiter(void 0, void 0, void 0, function* () {
                const staticc = yield new static_model_1.StaticModel({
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
                const res = yield agent.delete(`/api/statics/${staticc._id.toString()}`).send();
                expect(res.status).toBe(403);
            }));
        });
    });
});
//# sourceMappingURL=static.router.test.js.map
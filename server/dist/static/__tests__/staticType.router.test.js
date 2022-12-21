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
const staticType_model_1 = require("../staticType.model");
const app_1 = require("../../app");
const supertest_1 = __importDefault(require("supertest"));
describe('staticType.router', () => {
    jest.setTimeout(60000);
    const agentWithApiKey = (0, appUtils_1.createAgentWithApiKey)();
    const agent = supertest_1.default.agent(app_1.app);
    afterAll(() => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, appUtils_1.closeAll)();
    }));
    beforeEach(() => __awaiter(void 0, void 0, void 0, function* () {
        yield staticType_model_1.StaticTypeModel.deleteMany({});
    }));
    afterEach(() => __awaiter(void 0, void 0, void 0, function* () {
        yield staticType_model_1.StaticTypeModel.deleteMany({});
    }));
    describe('/api/static-types', () => {
        describe('POST', () => {
            it('creates an staticType successfully', () => __awaiter(void 0, void 0, void 0, function* () {
                const res = yield agentWithApiKey.post('/api/static-types').send({
                    name: 'Foo',
                    accessor: 'foo',
                    description: 'Foo bar',
                });
                expect(res.status).toBe(200);
                expect(res.body.data).toHaveProperty('name');
                expect(res.body.data).toHaveProperty('accessor');
                expect(res.body.data).toHaveProperty('description');
            }));
            it('throws error because api key wasn\'t specified', () => __awaiter(void 0, void 0, void 0, function* () {
                const res = yield agent.post('/api/static-types').send({
                    name: 'Foo',
                    accessor: 'foo',
                    description: 'Foo bar',
                });
                expect(res.status).toBe(403);
            }));
        });
        describe('GET', () => {
            it('returns list of static-types successfully', () => __awaiter(void 0, void 0, void 0, function* () {
                yield new staticType_model_1.StaticTypeModel({
                    name: 'Foo',
                    accessor: 'foo',
                    description: 'Foo bar',
                }).save();
                yield new staticType_model_1.StaticTypeModel({
                    name: 'Bar',
                    accessor: 'bar',
                    description: 'Bar foo',
                }).save();
                const res = yield agent.get('/api/static-types').send();
                expect(res.status).toBe(200);
                expect(res.body).toHaveLength(2);
            }));
        });
    });
    describe('/api/static-types/:id', () => {
        describe('GET', () => {
            it('returns an staticType successfully', () => __awaiter(void 0, void 0, void 0, function* () {
                const staticType = yield new staticType_model_1.StaticTypeModel({
                    name: 'Foo',
                    accessor: 'foo',
                    description: 'Foo bar',
                }).save();
                const res = yield agent.get(`/api/static-types/${staticType._id.toString()}`);
                expect(res.status).toBe(200);
                expect(res.body).toHaveProperty('name');
                expect(res.body).toHaveProperty('accessor');
                expect(res.body).toHaveProperty('description');
            }));
        });
        describe('PATCH', () => {
            it('modifies an staticType successfully', () => __awaiter(void 0, void 0, void 0, function* () {
                const staticType = yield new staticType_model_1.StaticTypeModel({
                    name: 'Foo',
                    accessor: 'foo',
                    description: 'Foo bar',
                }).save();
                const res = yield agentWithApiKey.patch(`/api/static-types/${staticType._id.toString()}`).send({ name: 'Barcito' });
                expect(res.status).toBe(200);
                expect(res.body.data).toHaveProperty('name', 'Barcito');
            }));
            it('throws error because api key wasn\'t specified', () => __awaiter(void 0, void 0, void 0, function* () {
                const staticType = yield new staticType_model_1.StaticTypeModel({
                    name: 'Foo',
                    accessor: 'foo',
                    description: 'Foo bar',
                }).save();
                const res = yield agent.patch(`/api/static-types/${staticType._id.toString()}`).send({ name: 'Foo' });
                expect(res.status).toBe(403);
            }));
        });
        describe('DELETE', () => {
            it('deletes an staticType successfully', () => __awaiter(void 0, void 0, void 0, function* () {
                const staticType = yield new staticType_model_1.StaticTypeModel({
                    name: 'Foo',
                    accessor: 'foo',
                    description: 'Foo bar',
                }).save();
                const res = yield agentWithApiKey.delete(`/api/static-types/${staticType._id.toString()}`).send();
                expect(res.status).toBe(200);
            }));
            it('throws error because api key wasn\'t specified', () => __awaiter(void 0, void 0, void 0, function* () {
                const staticType = yield new staticType_model_1.StaticTypeModel({
                    name: 'Foo',
                    accessor: 'foo',
                    description: 'Foo bar',
                }).save();
                const res = yield agent.delete(`/api/static-types/${staticType._id.toString()}`).send();
                expect(res.status).toBe(403);
            }));
        });
    });
});
//# sourceMappingURL=staticType.router.test.js.map
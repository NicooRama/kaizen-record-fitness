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
const staticType_validation_1 = require("../staticType.validation");
const mongo_1 = require("../../core/mongo");
const appUtils_1 = require("../../test/appUtils");
const node_core_1 = require("@consus/node-core");
const staticType_model_1 = require("../staticType.model");
describe('staticType.validation', () => {
    jest.setTimeout(60000);
    describe('schema', () => {
        it('validates a static type successfully', () => __awaiter(void 0, void 0, void 0, function* () {
            const staticType = {
                name: 'Foo',
                accessor: 'foo',
                description: 'Foo bar',
            };
            const result = (0, staticType_validation_1.staticTypeValidationSchema)(true).validate(staticType);
            expect(result).not.toHaveProperty('error');
        }));
        it('validates a static type fails because name wasn\'t specified', () => __awaiter(void 0, void 0, void 0, function* () {
            const staticType = {
                accessor: 'foo',
                description: 'Foo bar',
            };
            const result = (0, staticType_validation_1.staticTypeValidationSchema)(true).validate(staticType);
            expect(result).toHaveProperty('error');
            expect(result.error.details[0]).toHaveProperty('path', ['name']);
            expect(result.error.details[0]).toHaveProperty('message', '"name" is required');
        }));
    });
    describe('Unique validations', () => {
        beforeAll(() => {
            (0, mongo_1.connectToMongo)();
        });
        afterAll(() => __awaiter(void 0, void 0, void 0, function* () {
            yield (0, appUtils_1.closeAll)();
        }));
        beforeEach(() => __awaiter(void 0, void 0, void 0, function* () {
            yield staticType_model_1.StaticTypeModel.deleteMany({});
        }));
        afterEach(() => __awaiter(void 0, void 0, void 0, function* () {
            yield staticType_model_1.StaticTypeModel.deleteMany({});
        }));
        describe('checkStaticTypeNameExists', () => {
            const error = (0, node_core_1.bodyError)(new node_core_1.Invalid('name', 'is already in use'));
            describe('creation', () => {
                it('validates a name that isn\'t in db successfully', () => __awaiter(void 0, void 0, void 0, function* () {
                    const next = jest.fn();
                    const req = {
                        body: {
                            name: 'Comidas'
                        }
                    };
                    yield (0, staticType_validation_1.checkStaticTypeNameExists)(req, null, next);
                    expect(next).toHaveBeenCalledWith();
                }));
                it('throws error because the name is in db', () => __awaiter(void 0, void 0, void 0, function* () {
                    const next = jest.fn();
                    const req = { body: { name: 'Comidas' } };
                    yield new staticType_model_1.StaticTypeModel({
                        name: 'Comidas',
                    }).save();
                    yield (0, staticType_validation_1.checkStaticTypeNameExists)(req, null, next);
                    expect(next).toHaveBeenCalledWith(error);
                }));
            });
            describe('edition', () => {
                it('validates a accessor that isn\'t in db successfully', () => __awaiter(void 0, void 0, void 0, function* () {
                    const next = jest.fn();
                    const createdStaticType = yield new staticType_model_1.StaticTypeModel({
                        name: 'Comidas',
                    }).save();
                    const req = {
                        body: { name: 'Comidas' },
                        params: { id: createdStaticType.id },
                    };
                    yield (0, staticType_validation_1.checkStaticTypeNameExists)(req, null, next);
                    expect(next).toHaveBeenCalledWith();
                }));
                it('throw error because the accessor is in db', () => __awaiter(void 0, void 0, void 0, function* () {
                    const next = jest.fn();
                    yield new staticType_model_1.StaticTypeModel({
                        name: 'Comidas',
                    }).save();
                    const createdStaticType = yield new staticType_model_1.StaticTypeModel({
                        name: 'Tags',
                    }).save();
                    const req = {
                        body: { name: 'Comidas' },
                        params: { id: createdStaticType.id },
                    };
                    yield (0, staticType_validation_1.checkStaticTypeNameExists)(req, null, next);
                    expect(next).toHaveBeenCalledWith(error);
                }));
            });
        });
        describe('validateUniqueStaticTypeAccessor', () => {
            const error = (0, node_core_1.bodyError)(new node_core_1.Invalid('accessor', 'is already in use'));
            describe('creation', () => {
                it('validates a name that isn\'t in db successfully', () => __awaiter(void 0, void 0, void 0, function* () {
                    const next = jest.fn();
                    const req = {
                        body: {
                            accessor: 'meals'
                        }
                    };
                    yield (0, staticType_validation_1.validateUniqueStaticTypeAccessor)(req, null, next);
                    expect(next).toHaveBeenCalledWith();
                }));
                it('throws error because the name is in db', () => __awaiter(void 0, void 0, void 0, function* () {
                    const next = jest.fn();
                    const req = { body: { accessor: 'meals' } };
                    yield new staticType_model_1.StaticTypeModel({
                        accessor: 'meals',
                    }).save();
                    yield (0, staticType_validation_1.validateUniqueStaticTypeAccessor)(req, null, next);
                    expect(next).toHaveBeenCalledWith(error);
                }));
            });
            describe('edition', () => {
                it('validates a accessor that isn\'t in db successfully', () => __awaiter(void 0, void 0, void 0, function* () {
                    const next = jest.fn();
                    const createdStaticType = yield new staticType_model_1.StaticTypeModel({
                        accessor: 'meals',
                    }).save();
                    const req = {
                        body: { accessor: 'meals' },
                        params: { id: createdStaticType.id },
                    };
                    yield (0, staticType_validation_1.validateUniqueStaticTypeAccessor)(req, null, next);
                    expect(next).toHaveBeenCalledWith();
                }));
                it('throw error because the accessor is in db', () => __awaiter(void 0, void 0, void 0, function* () {
                    const next = jest.fn();
                    yield new staticType_model_1.StaticTypeModel({
                        accessor: 'meals',
                    }).save();
                    const createdStaticType = yield new staticType_model_1.StaticTypeModel({
                        accessor: 'tags',
                    }).save();
                    const req = {
                        body: { accessor: 'meals' },
                        params: { id: createdStaticType.id },
                    };
                    yield (0, staticType_validation_1.validateUniqueStaticTypeAccessor)(req, null, next);
                    expect(next).toHaveBeenCalledWith(error);
                }));
            });
        });
    });
});
//# sourceMappingURL=staticType.validation.test.js.map
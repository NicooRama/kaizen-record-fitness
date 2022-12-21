"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StaticTypeModel = exports.StaticTypeSchema = void 0;
const mongoose_1 = require("mongoose");
exports.StaticTypeSchema = new mongoose_1.Schema({
    name: String,
    accessor: String,
    description: String,
    __v: { type: Number, select: false }
});
exports.StaticTypeModel = (0, mongoose_1.model)('StaticType', exports.StaticTypeSchema, 'statictypes');
//# sourceMappingURL=staticType.model.js.map
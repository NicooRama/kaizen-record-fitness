"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StaticModel = exports.StaticSchema = void 0;
const mongoose_1 = require("mongoose");
const staticType_model_1 = require("./staticType.model");
exports.StaticSchema = new mongoose_1.Schema({
    name: String,
    type: staticType_model_1.StaticTypeSchema,
    description: String,
    order: Number,
}, { timestamps: true });
exports.StaticModel = (0, mongoose_1.model)('Static', exports.StaticSchema, 'statics');
//# sourceMappingURL=static.model.js.map
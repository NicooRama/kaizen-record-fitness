"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RunningModel = exports.RunningSchema = void 0;
const mongoose_1 = require("mongoose");
exports.RunningSchema = new mongoose_1.Schema({
    userId: String,
    date: Date,
    duration: Number,
    distance: Number,
    rate: Number,
});
exports.RunningModel = (0, mongoose_1.model)('Running', exports.RunningSchema, 'runnings');
//# sourceMappingURL=running.model.js.map
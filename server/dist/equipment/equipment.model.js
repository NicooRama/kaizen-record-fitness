"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EquipmentModel = exports.EquipmentSchema = void 0;
const mongoose_1 = require("mongoose");
exports.EquipmentSchema = new mongoose_1.Schema({});
exports.EquipmentModel = (0, mongoose_1.model)('Equipment', exports.EquipmentSchema, 'equipments');
//# sourceMappingURL=equipment.model.js.map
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
exports.find = void 0;
const staticType_logging_1 = require("./staticType.logging");
const staticType_model_1 = require("./staticType.model");
const static_model_1 = require("./static.model");
const find = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    staticType_logging_1.staticTypeLogging.find.start(req);
    let staticType;
    try {
        staticType = yield staticType_model_1.StaticTypeModel.findById(req.params.id).lean();
    }
    catch (e) {
        staticType_logging_1.staticTypeLogging.find.error(req, e);
        return next(e);
    }
    if (!staticType) {
        return res.json(null);
    }
    let statics;
    statics = yield static_model_1.StaticModel.find({ 'type.accessor': staticType.accessor }).lean();
    return res.json(Object.assign(Object.assign({}, staticType), { values: statics }));
});
exports.find = find;
//# sourceMappingURL=staticType.controller.js.map
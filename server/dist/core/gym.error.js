"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GymError = void 0;
class GymError extends Error {
    constructor(status, message, friendlyMessage) {
        super(message);
        this.name = this.constructor.name;
        Error.captureStackTrace(this, this.constructor);
        this.status = status;
        this.friendlyMessage = friendlyMessage;
    }
}
exports.GymError = GymError;
//# sourceMappingURL=gym.error.js.map
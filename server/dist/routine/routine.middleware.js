"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateRequiredEquipment = void 0;
const calculateRequiredEquipment = (req, res, next) => {
    const routine = req.body;
    routine.days.forEach((routineDay) => {
        let requiredEquipments = [];
        routineDay.exerciseGroups.forEach((exerciseGroup) => {
            exerciseGroup.exercises.forEach((routineExercise) => {
                requiredEquipments = [...requiredEquipments, ...routineExercise.base.requiredEquipments];
            });
        });
        //without duplicated
        routineDay.requiredEquipments = [...new Map(requiredEquipments.map(item => [item._id, item])).values()];
    });
    next();
};
exports.calculateRequiredEquipment = calculateRequiredEquipment;
//# sourceMappingURL=routine.middleware.js.map
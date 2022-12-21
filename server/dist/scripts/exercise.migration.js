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
const exercises_json_1 = __importDefault(require("./data/exercises.json"));
const axios_1 = __importDefault(require("axios"));
const fs_1 = __importDefault(require("fs"));
const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2MzU0MTIwOTBmMDg1YjAyNzFiMTQ3YWUiLCJ1c2VybmFtZSI6Im5pY29sYXNlemVxdWllbHJhbWFAZ21haWwuY29tIiwiaWF0IjoxNjY2NDU1MDY1LCJleHAiOjE2OTgwMTI2NjV9.pGQZFV6f1UrPmPf_LzV2iOOBVyfP-svSlwuN0OQIPZY';
const xApiKey = 'YBiIiNAnp9IMIhwFCjnl7b4QCwSRpmLE';
const Authorization = `Bearer ${token}`;
const apiUrl = 'http://localhost:4040/api';
const adminApi = axios_1.default.create({
    baseURL: apiUrl,
    headers: {
        ['x-api-key']: xApiKey
    }
});
const userApi = axios_1.default.create({
    baseURL: apiUrl,
    headers: {
        Authorization
    }
});
class PersistorError extends Error {
    constructor(e, addedMessage) {
        super(e.message);
        this.addedMessage = addedMessage;
        this.name = this.constructor.name;
        this.wrappedError = e;
        Error.captureStackTrace(e);
    }
}
let groups, modalities, muscles, secondaryMuscles, equipments, plans, actions = [];
const findOrPersistStatic = (statics, name) => __awaiter(void 0, void 0, void 0, function* () {
    const foundStatic = statics.find(staticc => staticc.name === name);
    if (!foundStatic) {
        try {
            const axiosResponse = yield adminApi.post('/statics', {
                name,
                type: statics[0].type
            });
            const staticc = axiosResponse.data.data;
            statics.push(staticc);
            return staticc;
        }
        catch (e) {
            throw new PersistorError(e, `No se pudo persistir el estático [${name}] dentro del tipo [${statics[0].type.accessor}]`);
        }
    }
    return foundStatic;
});
const loadAssets = () => __awaiter(void 0, void 0, void 0, function* () {
    const statics = (yield userApi.get('/statics')).data;
    groups = statics.filter((staticc) => staticc.type.accessor === 'group');
    muscles = statics.filter((staticc) => staticc.type.accessor === 'muscle');
    secondaryMuscles = statics.filter((staticc) => staticc.type.accessor === 'secondaryMuscle');
    equipments = statics.filter((staticc) => staticc.type.accessor === 'equipment');
    modalities = statics.filter((staticc) => staticc.type.accessor === 'modality');
    plans = statics.filter((staticc) => staticc.type.accessor === 'plan');
    actions = statics.filter((staticc) => staticc.type.accessor === 'action');
});
const migrateExercises = () => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    yield loadAssets();
    const legacyExercises = exercises_json_1.default;
    // const legacyExercises: LegacyExercise[] = (legacyExercisesJson as LegacyExercise[]).filter(({name}) => name === 'Press con mancuernas en banco plano');
    const summary = [];
    for (let i = 0; i < legacyExercises.length; i++) {
        const legacyExercise = legacyExercises[i];
        console.log(`Persistiendo [${legacyExercise.name}]...`);
        try {
            let exercise = {
                name: legacyExercise.name,
                images: legacyExercise.images.filter(image => !!image.content)
                    .map((image) => {
                    if (!image.content.startsWith('http')) {
                        return {
                            file: image.content
                        };
                    }
                    else {
                        return {
                            url: image.content
                        };
                    }
                }),
                description: legacyExercise.description || '',
                observations: legacyExercise.observations || [],
                videos: legacyExercise.videos || [],
                plans: [],
                requiredEquipments: [],
                modalities: [],
            };
            const group = yield findOrPersistStatic(groups, legacyExercise.mainMuscle);
            if (group) {
                exercise.group = group;
            }
            const mainMuscle = yield findOrPersistStatic(muscles, legacyExercise.mainMuscle);
            if (mainMuscle) {
                exercise.mainMuscle = mainMuscle;
            }
            if (legacyExercise.secondaryMuscles) {
                exercise.secondaryMuscles = [];
                for (let j = 0; j < legacyExercise.secondaryMuscles.length; j++) {
                    const secondaryMuscle = yield findOrPersistStatic(secondaryMuscles, legacyExercise.secondaryMuscles[j]);
                    exercise.secondaryMuscles.push(secondaryMuscle);
                }
            }
            if (legacyExercise.tags) {
                for (let j = 0; j < legacyExercise.tags.length; j++) {
                    const tag = legacyExercise.tags[j];
                    const normalizedTag = tag.toLowerCase();
                    let foundTag;
                    if (normalizedTag === 'pull' || normalizedTag === 'push') {
                        foundTag = yield findOrPersistStatic(actions, tag);
                        exercise.action = foundTag;
                    }
                    else if (normalizedTag === 'ax1') {
                        foundTag = yield findOrPersistStatic(plans, tag);
                        exercise.plans.push(foundTag);
                    }
                    else if (normalizedTag === 'en casa') {
                        foundTag = yield findOrPersistStatic(modalities, 'Hogar');
                        exercise.modalities.push(foundTag);
                    }
                    else if ([
                        'con barra de dominadas',
                        'con banda',
                        'con mancuernas',
                        'con barra',
                        'con maquina'
                    ].some((str) => str === normalizedTag)) {
                        if (normalizedTag === 'con barra de dominadas') {
                            foundTag = yield findOrPersistStatic(equipments, 'Barra de dominadas');
                        }
                        else if (normalizedTag === 'con banda') {
                            foundTag = yield findOrPersistStatic(equipments, 'Banda');
                        }
                        else if (normalizedTag === 'con mancuernas') {
                            foundTag = yield findOrPersistStatic(equipments, 'Mancuernas');
                        }
                        else if (normalizedTag === 'con maquina') {
                            foundTag = yield findOrPersistStatic(equipments, 'Maquina');
                        }
                        else if (normalizedTag === 'con barra') {
                            foundTag = yield findOrPersistStatic(equipments, 'Barra larga');
                        }
                        if (foundTag) {
                            exercise.requiredEquipments.push(foundTag);
                        }
                    }
                }
            }
            const normalizedName = legacyExercise.name.toLowerCase();
            const searchedEquipments = ['Banco plano', 'Banco inclinado', 'Banco declinado', 'Banco scott'];
            for (let j = 0; j < searchedEquipments.length; j++) {
                const searchedEquipment = searchedEquipments[j];
                if (normalizedName.includes(searchedEquipment.toLowerCase())
                    && !exercise.requiredEquipments.some((equipment) => equipment.name.toLowerCase() === searchedEquipment.toLowerCase())) {
                    const equipment = yield findOrPersistStatic(equipments, searchedEquipment);
                    if (equipment) {
                        exercise.requiredEquipments.push(equipment);
                    }
                }
            }
            if (normalizedName.includes('dominadas')
                && !exercise.requiredEquipments.some((equipment) => equipment.name.toLowerCase() === 'dominadas')) {
                const equipment = yield findOrPersistStatic(equipments, 'Barra de dominadas');
                if (equipment) {
                    exercise.requiredEquipments.push(equipment);
                }
            }
            if (normalizedName.includes('mancuerna')
                && !exercise.requiredEquipments.some((equipment) => equipment.name.toLowerCase() === 'mancuernas')) {
                const equipment = yield findOrPersistStatic(equipments, 'Mancuernas');
                if (equipment) {
                    exercise.requiredEquipments.push(equipment);
                }
            }
            if (normalizedName.includes('banda')
                && exercise.mainMuscle.name !== 'Gluteos'
                && !exercise.requiredEquipments.some((equipment) => equipment.name.toLowerCase() === 'banda')) {
                const equipment = yield findOrPersistStatic(equipments, 'Banda');
                if (equipment) {
                    exercise.requiredEquipments.push(equipment);
                }
            }
            if (legacyExercise.howTo) {
                exercise.howTo = {
                    shouldDo: legacyExercise.howTo.doing || [],
                    shouldNotDo: legacyExercise.howTo.notDoing || [],
                };
            }
            yield userApi.post('/exercises', exercise);
            summary.push({
                externalId: legacyExercise._id.$oid,
                name: legacyExercise.name,
                status: 'OK',
            });
        }
        catch (e) {
            console.log(e);
            console.log(`NO SE PUDO PERSISTIR [${legacyExercise.name}]`);
            const mainMessage = ((_a = e === null || e === void 0 ? void 0 : e.response) === null || _a === void 0 ? void 0 : _a.data) || e.message;
            console.log({
                externalId: legacyExercise._id.$oid,
                name: legacyExercise.name,
                status: 'ERROR',
                reason: (e.name === 'PersistorError' ? `${e.addedMessage} ${mainMessage}` : mainMessage)
            });
            summary.push({
                externalId: legacyExercise._id.$oid,
                name: legacyExercise.name,
                status: 'ERROR',
                reason: (e.name === 'PersistorError' ? `${e.addedMessage} ${mainMessage}` : mainMessage)
            });
        }
        fs_1.default.writeFileSync(`./src/scripts/data/summary.json`, JSON.stringify(summary), {
            encoding: "utf8",
            flag: "w"
        });
    }
});
migrateExercises();
//# sourceMappingURL=exercise.migration.js.map
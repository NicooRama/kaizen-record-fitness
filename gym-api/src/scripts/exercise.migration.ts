import legacyExercisesJson from './data/exercises.json';
import axios, {AxiosResponse} from 'axios';
import {ApiLogger} from "@consus/node-core";
import {Static} from "../static/static.interface";
import fs from "fs";

const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2MzU0MTIwOTBmMDg1YjAyNzFiMTQ3YWUiLCJ1c2VybmFtZSI6Im5pY29sYXNlemVxdWllbHJhbWFAZ21haWwuY29tIiwiaWF0IjoxNjY2NDU1MDY1LCJleHAiOjE2OTgwMTI2NjV9.pGQZFV6f1UrPmPf_LzV2iOOBVyfP-svSlwuN0OQIPZY';
const xApiKey = 'm5sfxVp9bIKLtuJlPhfCkLk6Ti0SUNLe';

const Authorization = `Bearer ${token}`

const apiUrl = 'http://localhost:4040/api';

const adminApi = axios.create({
    baseURL: apiUrl,
    headers: {
        ['x-api-key']: xApiKey
    }
});

const userApi = axios.create({
    baseURL: apiUrl,
    headers: {
        Authorization
    }
});


class PersistorError extends Error {
    wrappedError: any;

    constructor(e: any, public addedMessage: string) {
        super(e.message);
        this.name = this.constructor.name;
        this.wrappedError = e;
        Error.captureStackTrace(e);
    }
}

interface LegacyExercise {
    _id: {$oid: string};
    name: string;
    mainMuscle: string;
    secondaryMuscles?: string[];
    images: {
        order: number;
        content: string;
    }[];
    description?: string;
    observations: string[];
    videos: string[];
    tags: string[];
    howTo?: {
        doing: string[];
        notDoing: string[];
    };
    favorite: boolean;
    user_id: string;
}

let groups, modalities, muscles, secondaryMuscles, equipments, plans, actions : Static[] = [];

const findOrPersistStatic = async (statics: Static[], name: string) => {
    const foundStatic = statics.find(staticc => staticc.name === name);
    if (!foundStatic) {
        try {
            const axiosResponse: AxiosResponse<{ data: Static }> = await adminApi.post('/statics', {
                name,
                type: statics[0].type
            })
            const staticc = axiosResponse.data.data;
            statics.push(staticc);
            return staticc;
        } catch (e) {
            throw new PersistorError(e, `No se pudo persistir el estático [${name}] dentro del tipo [${statics[0].type.accessor}]`);
        }
    }
    return foundStatic;
}

const loadAssets = async () => {
    const statics = (await userApi.get('/statics')).data;
    groups = statics.filter((staticc) => staticc.type.accessor === 'group');
    muscles = statics.filter((staticc) => staticc.type.accessor === 'muscle');
    secondaryMuscles = statics.filter((staticc) => staticc.type.accessor === 'secondaryMuscle');
    equipments = statics.filter((staticc) => staticc.type.accessor === 'equipment');
    modalities = statics.filter((staticc) => staticc.type.accessor === 'modality');
    plans = statics.filter((staticc) => staticc.type.accessor === 'plan');
    actions = statics.filter((staticc) => staticc.type.accessor === 'action');
}

const migrateExercises = async () => {
    await loadAssets();
    const legacyExercises: LegacyExercise[] = (legacyExercisesJson as LegacyExercise[]);
    // const legacyExercises: LegacyExercise[] = (legacyExercisesJson as LegacyExercise[]).filter(({name}) => name === 'Press con mancuernas en banco plano');
    const summary = [];
    for (let i=0; i<legacyExercises.length; i++) {
        const legacyExercise = legacyExercises[i];
        console.log(`Persistiendo [${legacyExercise.name}]...`)
        try{
            let exercise: any = {
                name: legacyExercise.name,
                images: legacyExercise.images.filter(image => !!image.content)
                    .map((image) => {
                        if(!image.content.startsWith('http')) {
                            return {
                                file: image.content
                            }
                        } else {
                            return {
                                url: image.content
                            }
                        }
                    }),
                description: legacyExercise.description || '',
                observations: legacyExercise.observations || [],
                videos: legacyExercise.videos || [],
                plans: [],
                requiredEquipments: [],
                modalities: [],
            }

            const group = await findOrPersistStatic(groups, legacyExercise.mainMuscle);
            if(group) {
                exercise.group = group;
            }
            const mainMuscle = await findOrPersistStatic(muscles, legacyExercise.mainMuscle);
            if(mainMuscle) {
                exercise.mainMuscle = mainMuscle;
            }
            if(legacyExercise.secondaryMuscles) {
                exercise.secondaryMuscles = [];
                for(let j=0; j<legacyExercise.secondaryMuscles.length; j++ ) {
                    const secondaryMuscle = await findOrPersistStatic(secondaryMuscles, legacyExercise.secondaryMuscles[j]);
                    exercise.secondaryMuscles.push(secondaryMuscle);
                }
            }

            if(legacyExercise.tags) {
                for(let j=0; j<legacyExercise.tags.length; j++) {
                    const tag = legacyExercise.tags[j];
                    const normalizedTag = tag.toLowerCase();
                    let foundTag;
                    if(normalizedTag === 'pull' || normalizedTag === 'push') {
                        foundTag = await findOrPersistStatic(actions, tag);
                        exercise.action = foundTag;
                    } else if(normalizedTag === 'ax1') {
                        foundTag = await findOrPersistStatic(plans, tag);
                        exercise.plans.push(foundTag);
                    } else if(normalizedTag === 'en casa') {
                        foundTag = await findOrPersistStatic(modalities, 'Hogar');
                        exercise.modalities.push(foundTag);
                    } else if(
                        [
                            'con barra de dominadas',
                            'con banda',
                            'con mancuernas',
                            'con barra',
                            'con maquina'
                        ].some((str) => str === normalizedTag)){
                        if(normalizedTag === 'con barra de dominadas') {
                            foundTag = await findOrPersistStatic(equipments, 'Barra de dominadas');
                        } else if(normalizedTag === 'con banda') {
                            foundTag = await findOrPersistStatic(equipments, 'Banda');
                        } else if(normalizedTag === 'con mancuernas') {
                            foundTag = await findOrPersistStatic(equipments, 'Mancuernas');
                        } else if(normalizedTag === 'con maquina') {
                            foundTag = await findOrPersistStatic(equipments, 'Maquina');
                        } else if(normalizedTag === 'con barra') {
                            foundTag = await findOrPersistStatic(equipments, 'Barra larga');
                        }
                        if(foundTag) {
                            exercise.requiredEquipments.push(foundTag);
                        }
                    }
                }
            }

            const normalizedName = legacyExercise.name.toLowerCase();
            const searchedEquipments = ['Banco plano', 'Banco inclinado', 'Banco declinado', 'Banco scott'];

            for(let j=0; j<searchedEquipments.length; j++) {
                const searchedEquipment = searchedEquipments[j];
                if(normalizedName.includes(searchedEquipment.toLowerCase())
                    && !exercise.requiredEquipments.some((equipment) => equipment.name.toLowerCase() === searchedEquipment.toLowerCase())
                ) {
                    const equipment = await findOrPersistStatic(equipments, searchedEquipment);
                    if(equipment) { exercise.requiredEquipments.push(equipment) }
                }
            }

            if(normalizedName.includes('dominadas')
                && !exercise.requiredEquipments.some((equipment) => equipment.name.toLowerCase() === 'dominadas')
            ) {
                const equipment = await findOrPersistStatic(equipments, 'Barra de dominadas');
                if(equipment) { exercise.requiredEquipments.push(equipment) }
            }

            if(normalizedName.includes('mancuerna')
                && !exercise.requiredEquipments.some((equipment) => equipment.name.toLowerCase() === 'mancuernas')
            ) {
                const equipment = await findOrPersistStatic(equipments, 'Mancuernas');
                if(equipment) { exercise.requiredEquipments.push(equipment) }
            }

            if(
                normalizedName.includes('banda')
                && exercise.mainMuscle.name !== 'Gluteos'
                && !exercise.requiredEquipments.some((equipment) => equipment.name.toLowerCase() === 'banda')
            ) {
                const equipment = await findOrPersistStatic(equipments, 'Banda');
                if(equipment) { exercise.requiredEquipments.push(equipment) }
            }



            if(legacyExercise.howTo) {
                exercise.howTo = {
                    shouldDo: legacyExercise.howTo.doing || [],
                    shouldNotDo: legacyExercise.howTo.notDoing || [],
                }
            }

            await userApi.post('/exercises', exercise);
            summary.push({
                externalId: legacyExercise._id.$oid,
                name: legacyExercise.name,
                status: 'OK',
            });
        }catch(e) {
            console.log(e);
            console.log(`NO SE PUDO PERSISTIR [${legacyExercise.name}]`)
            const mainMessage: string = e?.response?.data || e.message;
            console.log({
                externalId: legacyExercise._id.$oid,
                name: legacyExercise.name,
                status: 'ERROR',
                reason: (e.name === 'PersistorError' ? `${e.addedMessage} ${mainMessage}` : mainMessage)
            })
            summary.push({
                externalId: legacyExercise._id.$oid,
                name: legacyExercise.name,
                status: 'ERROR',
                reason: (e.name === 'PersistorError' ? `${e.addedMessage} ${mainMessage}` : mainMessage)
            });
        }

        fs.writeFileSync(`./src/scripts/data/summary.json`, JSON.stringify(summary), {
            encoding: "utf8",
            flag: "w"
        });
    }
}

migrateExercises();

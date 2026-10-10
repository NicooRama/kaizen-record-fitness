import {Static} from "../statics/static.interface";

export interface Media {
    _id?: string;
    /** URL externa que cargó el usuario. */
    url?: string;
    /** URL en el storage propio, la que hay que mostrar si existe. */
    storedUrl?: string;
    /** Archivo nuevo como data URL (`data:image/png;base64,…`); el server lo sube. */
    file?: string;
}

export interface Exercise {
    _id?: string;
    /** El ejercicio del sistema del que es copia (al editar uno del sistema se crea una copia propia). */
    baseId?: string;
    /** Sin `userId` es un ejercicio del sistema. */
    userId?: string | null;
    name: string;
    group?: Static | null;
    mainMuscle?: Static | null;
    secondaryMuscles: Static[];
    images: Media[];
    description: string;
    observations: string[];
    videos: Media[];
    plans: Static[];
    action?: Static | null;
    requiredEquipments: Static[];
    modalities: Static[];
    tags: Static[];
    howTo: {
        shouldDo: string[];
        shouldNotDo: string[];
    };
    steps: string[];
}

import { Static } from "../statics/static.interfaces";

export interface Image {
    url?: string;
    storedUrl?: string;
    file?: string;
}

export interface Exercise {
    _id?: string;
    baseId?: string;
    userId?: string;
    name: string;
    group: Static;
    mainMuscle: Static;
    secondaryMuscles: Static[];
    images: Image[];
    description: string;
    observations: string[];
    videos: string[];
    plans: Static[];
    action: Static;
    requiredEquipments: Static[];
    modalities: Static[];
    tags: Static[];
    howTo: {
        shouldDo: string[];
        shouldNotDo: string[];
    };
    steps: string[];
    //favorite: string[]; //en el user
}

export interface Muscle {
    name: string;
}

export interface Group {
    name: string;
}

export interface Image {
    url?: string;
    storedUrl?: string;
    file?: string;
}

export interface Static{

}

export interface Exercise {
    id?: string;
    baseId?: string;
    userId?: string;
    name: string;
    group: Group;
    mainMuscle: Muscle;
    secondaryMuscles: Muscle[];
    images: Image[];
    description: string;
    observations: string[];
    videos: string[];
    tags: Static[]; //generalizar
    howTo: {
        shouldDo: string[];
        shouldNotDo: string[];
    };
    //favorite: string[]; //en el user
}

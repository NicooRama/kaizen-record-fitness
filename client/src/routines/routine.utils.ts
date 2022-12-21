import {RoutineDay} from "./routine.interface";

export const renderType = (type: string) => {
    return type === 'daily' ? 'Diaria' : 'Cíclica';
}

export const renderSerieType = (type: string) => {
    return type === 'conventional' ? 'Convencional' : 'Rondas';
}

export const renderDaySerieType = (day: RoutineDay) => {
    if(day.serieType === 'conventional') return 'Convencional';
    return `${day.roundsQuantity} rondas`;
}

export enum ExerciseGroupType {
    NORMAL = 'normal',
    SUPER_SET = 'superset'
}

export const renderExerciseGroupType = (type: string) => {
    return type === 'normal' ? 'Normal' : 'Super serie';
}

export enum SetType {
    SECONDS = 'time',
    QUANTITY = 'quantity',
    FAILURE = 'failure',
    MINMAX = 'min-max',
}

const setTypeDisplayMap = new Map<string, string>([
    ['time', 'segundos'],
    ['quantity', 'repeticiones'],
    ['failure', 'al fallo'],
    ['min-max', 'como maximo'],
])

export const renderSetType = (type: string) => {
    return setTypeDisplayMap.get(type)
}

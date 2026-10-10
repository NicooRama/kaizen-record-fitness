import {NextSet} from "./training.interface";

/**
 * La decisión de peso para la próxima vez. El color nunca va solo: lleva la
 * flecha o el "=" y el texto (o un `title` en la versión ícono).
 */
export const nextSetOptions: { value: NextSet, label: string, icon: string, tip: string, intent: 'success' | 'warning' | 'danger' }[] = [
    {value: NextSet.increase, label: 'Subir', icon: '↑', tip: 'Próxima vez: subir el peso', intent: 'success'},
    {value: NextSet.keep, label: 'Mantener', icon: '=', tip: 'Próxima vez: mantener el peso', intent: 'warning'},
    {value: NextSet.decrease, label: 'Bajar', icon: '↓', tip: 'Próxima vez: bajar el peso', intent: 'danger'},
];

export const nextSetOption = (value?: NextSet | null) => nextSetOptions.find(option => option.value === value);

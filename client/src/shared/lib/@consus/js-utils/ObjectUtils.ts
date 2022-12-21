export const isObject = (value: any) => typeof value === 'object' &&
    !Array.isArray(value) &&
    value !== null

export const objectPropertyToArray = (objectOrValue: any, keysAcummulator: string[]): any[] => {
    if(isObject(objectOrValue)){
        const keys = Object.keys(objectOrValue);
        const key = keys[0]
        keysAcummulator.push(key)
        return objectPropertyToArray(objectOrValue[key], keysAcummulator);
    } else {
        keysAcummulator.push(objectOrValue)
        return keysAcummulator;
    }
}

export const objectToPropertiesArray = (object: any) => {
    if(!isObject(object)) {
        return []
    };
    return Object.keys(object).map((key) => objectPropertyToArray(object[key], [key]));
}

export const propertyArrayToQueryParam = (array: any[]) => {
    const parts = [...array];
    const value = parts.pop();
    return parts.join('.') + '=' + value;
}

export const objectToQueryParam = (object: any) => {
    const propertiesArray = objectToPropertiesArray(object);
    return propertiesArray.map((properties) => propertyArrayToQueryParam(properties)).join(',')
}

export const deleteUndefinedProps = (object: any) => {
    const normalizedObject = {...object};
    Object.keys(normalizedObject).forEach((key) => {
        if(normalizedObject[key] === undefined) {
            delete normalizedObject[key]
        }
    });
    return normalizedObject;
}

export const clone = (object: any) => JSON.parse(JSON.stringify(object));

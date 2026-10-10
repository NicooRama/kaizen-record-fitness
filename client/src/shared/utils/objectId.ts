let counter = Math.floor(Math.random() * 0xffffff);

const hex = (value: number, length: number) => value.toString(16).padStart(length, '0').slice(-length);

/**
 * Un id con el formato de un ObjectId de Mongo (24 hex), generado en el front.
 *
 * Los grupos y ejercicios nuevos de una rutina lo necesitan desde que se crean:
 * es la clave estable que usa el drag & drop y React. Mongo acepta el `_id` de
 * un subdocumento tal cual viene, así que se guarda sin traducir nada.
 */
export const objectId = () => {
    counter = (counter + 1) % 0xffffff;
    const timestamp = Math.floor(Date.now() / 1000);
    const random = Math.floor(Math.random() * 0xffffffffff);
    return hex(timestamp, 8) + hex(random, 10) + hex(counter, 6);
};

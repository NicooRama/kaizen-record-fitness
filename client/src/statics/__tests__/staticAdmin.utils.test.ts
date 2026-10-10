import {exercisesUsing, isDuplicate, matchesTypeSearch, newStatic, toAccessor, valuesOf} from "../staticAdmin.utils";
import {equipmentOf, exercisesExample, groupOf} from "../../exercises/exercise.examples";

describe('staticAdmin.utils', () => {
    const statics = [equipmentOf('Mancuernas'), equipmentOf('Barra larga'), groupOf('Pecho'), equipmentOf('Banco plano')];

    it('valuesOf filtra por tipo y ordena alfabéticamente', () => {
        expect(valuesOf(statics, 'equipment').map(value => value.name)).toEqual(['Banco plano', 'Barra larga', 'Mancuernas']);
    });

    it('isDuplicate ignora mayúsculas, tildes y espacios', () => {
        expect(isDuplicate(statics, '  mancuernas ')).toBe(true);
        expect(isDuplicate([groupOf('Bíceps')], 'biceps')).toBe(true);
        expect(isDuplicate(statics, 'Banda')).toBe(false);
    });

    it('matchesTypeSearch busca por nombre y por clave', () => {
        const type = {name: 'Músculos secundarios', accessor: 'secondaryMuscle'};
        expect(matchesTypeSearch(type, 'musculos')).toBe(true);
        expect(matchesTypeSearch(type, 'second')).toBe(true);
        expect(matchesTypeSearch(type, 'grupo')).toBe(false);
        expect(matchesTypeSearch(type, '')).toBe(true);
    });

    it('toAccessor arma una clave en camelCase sin tildes', () => {
        expect(toAccessor('Tipo de serie')).toBe('tipoDeSerie');
        expect(toAccessor('Músculos  secundarios')).toBe('musculosSecundarios');
        expect(toAccessor('Equipamiento')).toBe('equipamiento');
    });

    it('exercisesUsing cuenta los ejercicios que usan el valor según su tipo', () => {
        expect(exercisesUsing(exercisesExample, equipmentOf('Barra larga'))).toBe(2);
        expect(exercisesUsing(exercisesExample, groupOf('Pecho'))).toBe(2);
        expect(exercisesUsing(exercisesExample, equipmentOf('Pelota'))).toBe(0);
    });

    it('newStatic manda solo nombre y la copia del tipo, sin descripción vacía', () => {
        expect(newStatic(' Banda ', {_id: 't1', name: 'Equipamiento', accessor: 'equipment', description: ''}))
            .toEqual({name: 'Banda', type: {_id: 't1', name: 'Equipamiento', accessor: 'equipment'}});
    });
});

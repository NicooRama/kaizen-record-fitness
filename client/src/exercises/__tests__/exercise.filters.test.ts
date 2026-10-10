import {cleanExercise, mediaSrc} from "../exercise.utils";
import {
    activeFiltersCount,
    countForOption,
    emptyFilters,
    filterExercises,
    matchesSearch,
    sortExercises,
    toggleValue,
} from "../exercise.filters";
import {exerciseExample, exercisesExample} from "../exercise.examples";

describe('exercise.filters', () => {
    describe('matchesSearch', () => {
        it('ignora mayúsculas y tildes', () => {
            expect(matchesSearch(exerciseExample, 'PRESS banca')).toBe(true);
            expect(matchesSearch({...exerciseExample, name: 'Curl de bíceps'}, 'biceps')).toBe(true);
        });

        it('exige todas las palabras', () => {
            expect(matchesSearch(exerciseExample, 'press sentadilla')).toBe(false);
        });

        it('una búsqueda vacía deja pasar todo', () => {
            expect(matchesSearch(exerciseExample, '   ')).toBe(true);
        });
    });

    describe('filterExercises', () => {
        it('sin filtros devuelve todos', () => {
            expect(filterExercises(exercisesExample, emptyFilters)).toHaveLength(exercisesExample.length);
        });

        it('dentro de un filtro múltiple alcanza con uno de los valores', () => {
            const result = filterExercises(exercisesExample, {...emptyFilters, equipments: ['Mancuernas', 'Barra de dominadas']});
            expect(result.map(exercise => exercise.name)).toEqual(['Dominadas', 'Aperturas con mancuernas']);
        });

        it('entre filtros distintos exige todos', () => {
            const result = filterExercises(exercisesExample, {...emptyFilters, groups: ['Pecho'], equipments: ['Barra larga']});
            expect(result.map(exercise => exercise.name)).toEqual(['Press de banca plano']);
        });

        it('filtra por modalidad y acción', () => {
            const result = filterExercises(exercisesExample, {...emptyFilters, modality: 'Hogar', action: 'Pull'});
            expect(result.map(exercise => exercise.name)).toEqual(['Dominadas']);
        });

        it('combina la búsqueda con los filtros', () => {
            expect(filterExercises(exercisesExample, {...emptyFilters, groups: ['Espalda']}, 'remo')).toHaveLength(1);
        });
    });

    describe('countForOption', () => {
        it('cuenta ignorando la selección actual del mismo filtro', () => {
            const filters = {...emptyFilters, groups: ['Pecho']};
            expect(countForOption(exercisesExample, filters, 'groups', 'Espalda')).toBe(2);
            expect(countForOption(exercisesExample, filters, 'groups', 'Pecho')).toBe(2);
        });

        it('respeta los otros filtros', () => {
            const filters = {...emptyFilters, equipments: ['Mancuernas']};
            expect(countForOption(exercisesExample, filters, 'groups', 'Pecho')).toBe(1);
            expect(countForOption(exercisesExample, filters, 'groups', 'Espalda')).toBe(0);
        });
    });

    it('activeFiltersCount suma cada valor elegido', () => {
        expect(activeFiltersCount({modality: 'Gimnasio', groups: ['Pecho'], muscles: [], equipments: ['A', 'B']})).toBe(4);
    });

    it('sortExercises ordena por nombre y por alta', () => {
        expect(sortExercises(exercisesExample, 'az')[0].name).toBe('Aperturas con mancuernas');
        expect(sortExercises(exercisesExample, 'za')[0].name).toBe('Remo con barra');
        expect(sortExercises(exercisesExample, 'recent')[0]._id).toBe('65a000000000000000000004');
    });

    it('toggleValue agrega y quita', () => {
        expect(toggleValue(['a'], 'b')).toEqual(['a', 'b']);
        expect(toggleValue(['a', 'b'], 'a')).toEqual(['b']);
    });
});

describe('exercise.utils · medios', () => {
    it('mediaSrc prefiere lo guardado en el storage y acepta un video como texto suelto', () => {
        expect(mediaSrc({url: 'a', storedUrl: 'b'})).toBe('b');
        expect(mediaSrc('https://youtube.com/embed/x')).toBe('https://youtube.com/embed/x');
        expect(mediaSrc(undefined)).toBeUndefined();
    });

    it('cleanExercise convierte los medios de texto a {url}', () => {
        const cleaned = cleanExercise({...exerciseExample, videos: ['https://youtube.com/embed/x' as any, {url: ''}]});
        expect(cleaned.videos).toEqual([{url: 'https://youtube.com/embed/x'}]);
    });
});

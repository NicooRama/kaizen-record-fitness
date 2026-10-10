import {useCallback, useMemo} from "react";
import {useSearchParams} from "react-router-dom";
import {emptyFilters, ExerciseFilters, ExerciseSort} from "./exercise.filters";

const SEPARATOR = '|';

const params = {
    search: 'q',
    sort: 'orden',
    modality: 'modalidad',
    action: 'accion',
    groups: 'grupo',
    muscles: 'musculo',
    equipments: 'equipo',
} as const;

const sorts: ExerciseSort[] = ['az', 'za', 'recent'];

const readList = (searchParams: URLSearchParams, key: string) =>
    (searchParams.get(key) || '').split(SEPARATOR).filter(Boolean);

/**
 * El estado del listado (búsqueda, orden y filtros) vive en la URL: se puede
 * compartir, sobrevive a un refresh y "volver" desde el detalle lo restaura.
 */
export const useExerciseListParams = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const filters: ExerciseFilters = useMemo(() => ({
        modality: searchParams.get(params.modality) || undefined,
        action: searchParams.get(params.action) || undefined,
        groups: readList(searchParams, params.groups),
        muscles: readList(searchParams, params.muscles),
        equipments: readList(searchParams, params.equipments),
    }), [searchParams]);

    const search = searchParams.get(params.search) || '';
    const sortParam = searchParams.get(params.sort) as ExerciseSort;
    const sort: ExerciseSort = sorts.includes(sortParam) ? sortParam : 'az';

    const update = useCallback((changes: Record<string, string | undefined>) => {
        setSearchParams(previous => {
            const next = new URLSearchParams(previous);
            Object.entries(changes).forEach(([key, value]) => value ? next.set(key, value) : next.delete(key));
            return next;
        }, {replace: true});
    }, [setSearchParams]);

    const setFilters = useCallback((next: ExerciseFilters) => update({
        [params.modality]: next.modality,
        [params.action]: next.action,
        [params.groups]: next.groups.join(SEPARATOR),
        [params.muscles]: next.muscles.join(SEPARATOR),
        [params.equipments]: next.equipments.join(SEPARATOR),
    }), [update]);

    const setSearch = useCallback((value: string) => update({[params.search]: value}), [update]);

    const setSort = useCallback((value: ExerciseSort) => update({[params.sort]: value === 'az' ? undefined : value}), [update]);

    const clearFilters = useCallback(() => setFilters(emptyFilters), [setFilters]);

    return {filters, search, sort, setFilters, setSearch, setSort, clearFilters};
}

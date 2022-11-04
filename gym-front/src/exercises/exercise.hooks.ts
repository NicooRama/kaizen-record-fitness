import {useInfiniteQuery, useQuery} from "react-query";
import {useSelectedStatics} from "../core/customStatic.hooks";
import {useQueryParams, useQueryParamValue} from "../core/router.hooks";
import {Static} from "../statics/static.interfaces";
import {ExerciseService} from "./exercise.service";
import {deleteUndefinedProps, objectToQueryParam} from "../shared/lib/@consus/js-utils/ObjectUtils";
import {ObjectUtils} from "@consus/js-utils";
import {Exercise} from "./exercise.interface";

const key = 'exercises';

export const useExercise = (id: string): [Exercise, boolean] => {
    const {data, isLoading} = useQuery([key, id], () => {
        if (!id) return Promise.resolve(null)
        return ExerciseService.find(id)
    });
    return [data, isLoading]
}

export const useExercises = (): [Exercise[], boolean, () => void] => {
    const {modality, action, requiredEquipments, muscles, secondaryMuscles, group, name} = useQueryParams();
    const filters: any = deleteUndefinedProps({
        group: group ? {name: group} : undefined,
        name: name || undefined,
        action: action ? {name: action} : undefined,
        modalities: modality ? {name: modality} : undefined,
        requiredEquipments: requiredEquipments ? {name: requiredEquipments} : undefined,
        mainMuscle: muscles ? {name: muscles} : undefined,
        secondaryMuscles: secondaryMuscles ? {name: secondaryMuscles} : undefined,
    });

    const params: any = deleteUndefinedProps({
        filters: !ObjectUtils.isEmpty(filters) ? objectToQueryParam(filters) : undefined,
        limit: 10,
    })

    const {
        data,
        isFetching,
        fetchNextPage,
    } = useInfiniteQuery([key, {filters}],
        ({pageParam = 1}) => ExerciseService.allPaginated(pageParam, params),
        {
            getPreviousPageParam: (firstPage) => firstPage.prevPage ?? undefined,
            getNextPageParam: (lastPage) => lastPage.nextPage ?? undefined,
        },
    );

    const pages = data?.pages || [];
    const normalizedPages = pages as any[];
    const exercises: Exercise[] = normalizedPages.length > 0 ? normalizedPages.map(page => page.items).flat() : [];
    const normalizedFetchNextPage = fetchNextPage || (() => {});

    return [
        exercises,
        isFetching,
        normalizedFetchNextPage,
    ]
}

export const useSearchedName = () => {
    return (useQueryParamValue('name') as string)?.replace('contains:', '') || '';
}

export const useSelectedModality = () => {
    return useQueryParamValue('modality');
}

export const useSelectedAction = () => {
    return useQueryParamValue('action');
}

export const useSelectedGroup = () => {
    return useQueryParamValue('group');
}

export const useSelectedRequiredEquipments = (statics: Static[]) => {
    return useSelectedStatics('requiredEquipments', statics, '|');
}

export const useSelectedMuscles = (statics: Static[]) => {
    return useSelectedStatics('muscles', statics, '|');
}

export const useSelectedSecondaryMuscles = (statics: Static[]) => {
    return useSelectedStatics('secondaryMuscles', statics, '|');
}

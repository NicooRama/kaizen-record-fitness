import {useInfiniteQuery, useMutation, useQuery, useQueryClient} from "react-query";
import {useSelectedStatics} from "../core/customStatic.hooks";
import {useQueryParams, useQueryParamValue} from "../core/router.hooks";
import {Static} from "../statics/static.interfaces";
import {ExerciseService} from "./exercise.service";
import {deleteUndefinedProps, objectToQueryParam} from "../shared/lib/@consus/js-utils/ObjectUtils";
import {ObjectUtils} from "@consus/js-utils";
import {Exercise} from "./exercise.interface";
import {AxiosResponse} from "axios";
import {useHistory} from "react-router-dom";
import {NotifierService} from "../shared/notifier/notifier.service";
import {ExerciseMessages} from "./exercise.messages";
import {useMemo} from "react";
import {TrainingExerciseHistory} from "../trainings/training.interface";
import {getHighestValueSet, getHighestWeightSet} from "./exercise.utils";
import {toName} from "../statics/static.utils";

const key = 'exercises';

export const useExercise = (id: string): [Exercise, boolean] => {
    const {data, isLoading} = useQuery([key, id], () => {
        if (!id) return Promise.resolve(null)
        return ExerciseService.find(id)
    });
    return [data, isLoading]
}

export const useSaveExercise = (): [(values: any) => Promise<AxiosResponse>, boolean] => {
    const queryClient = useQueryClient();
    const history = useHistory();
    const mutation = useMutation(ExerciseService.create, {
        onSuccess: async (res) => {
            const exercise = res.data.data;
            queryClient.invalidateQueries({ queryKey: [key] });
            history.push(`/ejercicios/${exercise._id}`);
        },
        onError: async(error: any) => {
            const invalidBodyAttributes = error?.response?.data?.invalidBodyAttributes;
            if (invalidBodyAttributes?.length >= 0 && invalidBodyAttributes[0].reason === "is already in use") {
                NotifierService.showError(invalidBodyAttributes[0].name === 'name' && ExerciseMessages.nameAlreadyInUse);
                return;
            }
            NotifierService.showError(ExerciseMessages.SAVE_ERROR);
        }
    })
    return [mutation.mutateAsync, mutation.isLoading];
}

export const useRemoveExercise = (): [(id: string) => Promise<AxiosResponse>, boolean] => {
    const queryClient = useQueryClient()
    const mutation = useMutation(ExerciseService.delete, {
        onSuccess: async (res, id) => {
            await queryClient.invalidateQueries({
                predicate: query =>
                    query.queryKey[0] === key && query.queryKey[1]!== id,
            });
        },
        onError: async() => {
            NotifierService.showError(ExerciseMessages.REMOVE_ERROR);
        }
    });
    return [mutation.mutateAsync, mutation.isLoading]
}

export const useUpdateExercise = (): [(values: any) => Promise<AxiosResponse>, boolean] => {
    const queryClient = useQueryClient();
    const history = useHistory();
    const mutation = useMutation(ExerciseService.update, {
        onSuccess: async (res) => {
            const exercise = res.data.data;
            queryClient.invalidateQueries({ queryKey: [key] });
            history.push(`/ejercicios/${exercise._id}`);
        },
        onError: async(error: any) => {
            const invalidBodyAttributes = error?.response?.data?.invalidBodyAttributes;
            if (invalidBodyAttributes?.length >= 0 && invalidBodyAttributes[0].reason === "is already in use") {
                NotifierService.showError(invalidBodyAttributes[0].name === 'name' && ExerciseMessages.nameAlreadyInUse);
            }
            NotifierService.showError(ExerciseMessages.UPDATE_ERROR);
        }
    })
    return [mutation.mutateAsync, mutation.isLoading];
}

export const useExercises = () => {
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
        sort: 'name',
    })

    const {data, isLoading} = useQuery([key, {filters}], () => ExerciseService.all(params));
    return [data || [], isLoading]
}

export const useInfiniteExercises = (): [Exercise[], number, boolean, () => void] => {
    const {modality, action, requiredEquipments, muscles, secondaryMuscles, group, name, sort} = useQueryParams();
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
        sort: sort || 'name',
        limit: 10,
    })

    const {
        data,
        isFetching,
        fetchNextPage,
    } = useInfiniteQuery([key, {filters, sort}],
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
        pages[0]?.totalCount || 0,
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

export const useExerciseHistoryData = (trainingExerciseHistory: TrainingExerciseHistory | undefined) => {
    return useMemo(() => {
        if (!trainingExerciseHistory) return { historyWeights: [], historyReps: [], highestWeightSet: null, highestValueSet: null };

        const parsedHistory = trainingExerciseHistory.exercises.map(e => ({
            performedSets: e.performedSets,
            date: e.updatedAt,
            _id: e._id
        }));

        // Find the performed set with the highest weight
        const highestWeightSet = getHighestWeightSet(trainingExerciseHistory.exercises);
        const highestValueSet = getHighestValueSet(trainingExerciseHistory.exercises);

        const weights: any[] = [];
        const reps: any[] = [];

        let index = 1;
        parsedHistory.slice(-6).forEach((h, i) => {
            h.performedSets.forEach((p, j) => {
                index = index + 1;

                const metadata = {
                    weight: p.weight,
                    reps: p.value,
                    date: h.date
                }

                weights.push({
                    x: index,
                    y: p.weight,
                    metadata
                })

                reps.push({
                    x: index,
                    y: p.value,
                    metadata
                })
            })
        })

        return {
            historyWeights: [
                {
                    data: weights,
                    id: 'weight'
                }
            ],
            historyReps: [
                {
                    data: reps,
                    id: 'reps'
                }
            ],
            highestWeightSet,
            highestValueSet,
        }
    }, [trainingExerciseHistory])
}

export const useExerciseInformationItems = (exercise: Exercise | undefined) => {
    return useMemo(() => {
        if (!exercise) return [];
        return [
            {
                title: "Grupo",
                content: toName(exercise.group)
            },
            {
                title: 'Músculo principal',
                content: toName(exercise.mainMuscle)
            },
            {
                title: 'Músculos secundarios',
                content: exercise.secondaryMuscles.map(m => toName(m)).join(', ')
            },
            {
                title: 'Acción',
                content: toName(exercise.action)
            },
            {
                title: "Modalidad",
                content: exercise.modalities.map(m => toName(m)).join(', ')
            },
            {
                title: 'Equipamiento necesario',
                content: exercise.requiredEquipments.map(m => toName(m)).join(', ')
            }
        ]
    }, [exercise])
}

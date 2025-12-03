import {useMutation, useQuery, useQueryClient} from "react-query";
import {useQueryParams, useQueryParamValue} from "../core/router.hooks";
import {TrainingService} from "./training.service";
import {deleteUndefinedProps, objectToQueryParam} from "../shared/lib/@consus/js-utils/ObjectUtils";
import {ObjectUtils} from "@consus/js-utils";
import {Training, TrainingExerciseHistory} from "./training.interface";
import {AxiosResponse} from "axios";
import {useHistory} from "react-router-dom";
import {NotifierService} from "../shared/notifier/notifier.service";
import {TrainingMessages} from "./training.messages";

const key = 'trainings';
const trainingExercisesKey = 'trainingExercises';

export const useTraining = (id: string): [Training, boolean] => {
    const {data, isLoading} = useQuery([key, id], () => {
        if (!id) return Promise.resolve(null)
        return TrainingService.find(id)
    });
    return [data, isLoading]
}

export const useTrainingExerciseHistory = (id: string): [TrainingExerciseHistory | undefined, boolean] => {
    const {data, isLoading} = useQuery([trainingExercisesKey, id], () => {
        if (!id) return Promise.resolve(undefined)
        return TrainingService.exerciseHistory(id)
    });
    return [data, isLoading]
};

export const useSaveTraining = (): [(values: any) => Promise<AxiosResponse>, boolean] => {
    const queryClient = useQueryClient();
    const history = useHistory();
    const mutation = useMutation(TrainingService.create, {
        onSuccess: async (res) => {
            const training = res.data.data;
            queryClient.invalidateQueries({ queryKey: [key] });
            history.push(`/entrenamientos/${training._id}`);
        },
        onError: async(error: any) => {
            const invalidBodyAttributes = error?.response?.data?.invalidBodyAttributes;
            if (invalidBodyAttributes?.length >= 0 && invalidBodyAttributes[0].reason === "is already in use") {
                NotifierService.showError(invalidBodyAttributes[0].name === 'name' && TrainingMessages.NAME_ALREADY_IN_USE);
                return;
            }
            NotifierService.showError(TrainingMessages.SAVE_ERROR);
        }
    })
    return [mutation.mutateAsync, mutation.isLoading];
}

export const useRemoveTraining = (): [(id: string) => Promise<AxiosResponse>, boolean] => {
    const queryClient = useQueryClient()
    const mutation = useMutation(TrainingService.delete, {
        onSuccess: async (res, id) => {
            queryClient.invalidateQueries({ queryKey: [key] });
        },
        onError: async () => {
            NotifierService.showError(TrainingMessages.REMOVE_ERROR);
        }
    });
    return [mutation.mutateAsync, mutation.isLoading]
}

export const useUpdateTraining = (redirect = true): [(values: any) => Promise<AxiosResponse>, boolean] => {
    const queryClient = useQueryClient();
    const history = useHistory();
    const mutation = useMutation(TrainingService.update, {
        onSuccess: async (res) => {
            const training = res.data.data;
            queryClient.invalidateQueries({ queryKey: [key] });
            if(redirect) {
                history.push(`/entrenamientos/${training._id}`);
            } else {
                NotifierService.showSuccess(TrainingMessages.UPDATE_SUCCESS);
            }
        },
        onError: async(error: any) => {
            const invalidBodyAttributes = error?.response?.data?.invalidBodyAttributes;
            if (invalidBodyAttributes?.length >= 0 && invalidBodyAttributes[0].reason === "is already in use") {
                NotifierService.showError(invalidBodyAttributes[0].name === 'name' && TrainingMessages.NAME_ALREADY_IN_USE);
                return;
            }
            NotifierService.showError(TrainingMessages.UPDATE_ERROR);
        }
    })
    return [mutation.mutateAsync, mutation.isLoading];
}

export const useTrainings = () => {
    const {name, routineName, sort} = useQueryParams();
    const filters: any = deleteUndefinedProps({
        name: name || undefined,
        'routine.name': routineName || undefined,
    });

    const params: any = deleteUndefinedProps({
        filters: !ObjectUtils.isEmpty(filters) ? objectToQueryParam(filters) : undefined,
        sort: sort || '-updatedAt',
    })

    const {data, isLoading} = useQuery([key, {filters, sort}], () => TrainingService.all(params));
    return [data || [], isLoading]
}

export const useSelectedTraining = (id: string) => {
    const {data, isLoading, isFetching } = useQuery([key, id], () => {
        if (!id) return Promise.resolve(null)
        return TrainingService.find(id)
    });
    return [data, isLoading, isFetching]
}

export const useSearchedName = () => {
    return (useQueryParamValue('name') as string)?.replace('contains:', '') || '';
}

export const useSearchedRoutineName = () => {
    return (useQueryParamValue('routineName') as string)?.replace('contains:', '') || '';
}

export const useSelectedSort = () => {
    return useQueryParamValue('sort') || '-updatedAt';
}

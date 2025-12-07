import {useMutation, useQuery, useQueryClient} from "react-query";
import {useQueryParams, useQueryParamValue} from "../core/router.hooks";
import {RoutineService} from "./routine.service";
import {deleteUndefinedProps, objectToQueryParam} from "../shared/lib/@consus/js-utils/ObjectUtils";
import {ObjectUtils} from "@consus/js-utils";
import {Routine} from "./routine.interface";
import {AxiosResponse} from "axios";
import {useHistory} from "react-router-dom";
import {NotifierService} from "../shared/notifier/notifier.service";
import {RoutineMessages} from "./routine.messages";

const key = 'routines';

export const useRoutine = (id: string): [Routine, boolean] => {
    const {data, isLoading} = useQuery([key, id], () => {
        if (!id) return Promise.resolve(null)
        return RoutineService.find(id)
    });
    return [data, isLoading]
}

export const useSaveRoutine = (): [(values: any) => Promise<AxiosResponse>, boolean] => {
    const queryClient = useQueryClient();
    const history = useHistory();
    const mutation = useMutation(RoutineService.create, {
        onSuccess: async (res) => {
            const routine = res.data.data;
            queryClient.invalidateQueries({ queryKey: [key] });
            history.push(`/rutinas/${routine._id}`);
        },
        onError: async(error: any) => {
            const invalidBodyAttributes = error?.response?.data?.invalidBodyAttributes;
            if (invalidBodyAttributes?.length >= 0 && invalidBodyAttributes[0].reason === "is already in use") {
                NotifierService.showError(invalidBodyAttributes[0].name === 'name' && RoutineMessages.nameAlreadyInUse);
                return;
            }
            NotifierService.showError(RoutineMessages.SAVE_ERROR);
        }
    })
    return [mutation.mutateAsync, mutation.isLoading];
}

export const useRemoveRoutine = (): [(id: string) => Promise<AxiosResponse>, boolean] => {
    const queryClient = useQueryClient()
    const mutation = useMutation(RoutineService.delete, {
        onSuccess: async (res, id) => {
            await queryClient.cancelQueries(key)
            queryClient.invalidateQueries({ queryKey: [key] });
        },
        onError: async () => {
            NotifierService.showError(RoutineMessages.REMOVE_ERROR);
        }
    });
    return [mutation.mutateAsync, mutation.isLoading]
}

export const useUpdateRoutine = (): [(values: any) => Promise<AxiosResponse>, boolean] => {
    const queryClient = useQueryClient();
    const history = useHistory();
    const mutation = useMutation(RoutineService.update, {
        onSuccess: async (res) => {
            const routine = res.data.data;
            queryClient.invalidateQueries({ queryKey: [key] });
            history.push(`/rutinas/${routine._id}`);
        },
        onError: async(error: any) => {
            const invalidBodyAttributes = error?.response?.data?.invalidBodyAttributes;
            if (invalidBodyAttributes?.length >= 0 && invalidBodyAttributes[0].reason === "is already in use") {
                NotifierService.showError(invalidBodyAttributes[0].name === 'name' && RoutineMessages.nameAlreadyInUse);
                return;
            }
            NotifierService.showError(RoutineMessages.UPDATE_ERROR);
        }
    })
    return [mutation.mutateAsync, mutation.isLoading];
}

export const useRoutines = () => {
    const {name, sort} = useQueryParams();
    const filters: any = deleteUndefinedProps({
        name: name || undefined,
    });

    const params: any = deleteUndefinedProps({
        filters: !ObjectUtils.isEmpty(filters) ? objectToQueryParam(filters) : undefined,
        sort: sort || 'name',
    })

    const {data, isLoading} = useQuery([key, {filters, sort}], () => RoutineService.all(params));
    return [data || [], isLoading]
}

export const useSelectedRoutine = (id: string) => {
    const {data, isLoading} = useQuery([key, id], () => {
        if (!id) return Promise.resolve(null)
        return RoutineService.find(id)
    });
    return [data, isLoading]
}


export const useSearchedName = () => {
    return (useQueryParamValue('name') as string)?.replace('contains:', '') || '';
}

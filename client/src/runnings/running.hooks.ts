import {useMutation, useQuery, useQueryClient} from "react-query";
import {useQueryParams} from "../core/router.hooks";
import {RunningService} from "./running.service";
import {deleteUndefinedProps, objectToQueryParam, ObjectUtils} from "@consus/js-utils";
import {Running} from "./running.interface";
import {AxiosResponse} from "axios";
import {useHistory} from "react-router-dom";
import {NotifierService} from "../shared/notifier/notifier.service";
import {RunningMessages} from "./running.messages";

const key = 'runnings';

export const useRunning = (id: string): [Running, boolean] => {
    const {data, isLoading} = useQuery([key, id], () => {
        if (!id) return Promise.resolve(null)
        return RunningService.find(id)
    });
    return [data, isLoading]
}

export const useSaveRunning = (): [(values: any) => Promise<AxiosResponse>, boolean] => {
    const queryClient = useQueryClient();
    const history = useHistory();
    const mutation = useMutation(RunningService.create, {
        onSuccess: async (res) => {
            const running = res.data.data;
            queryClient.invalidateQueries({ queryKey: [key] });
            history.push(`/corridas/${running._id}`);
        },
        onError: async(error: any) => {
            const invalidBodyAttributes = error?.response?.data?.invalidBodyAttributes;
            if (invalidBodyAttributes?.length >= 0 && invalidBodyAttributes[0].reason === "is already in use") {
                NotifierService.showError(invalidBodyAttributes[0].name === 'name' && RunningMessages.NAME_ALREADY_IN_USE);
                return;
            }
            NotifierService.showError(RunningMessages.SAVE_ERROR);
        }
    })
    return [mutation.mutateAsync, mutation.isLoading];
}

export const useRemoveRunning = (): [(id: string) => Promise<AxiosResponse>, boolean] => {
    const queryClient = useQueryClient()
    const mutation = useMutation(RunningService.delete, {
        onSuccess: async (res, id) => {
            await queryClient.invalidateQueries({
                predicate: query =>
                    query.queryKey[0] === key && query.queryKey[1]!== id,
            });
        },
        onError: async () => {
            NotifierService.showError(RunningMessages.REMOVE_ERROR);
        }
    });
    return [mutation.mutateAsync, mutation.isLoading]
}

export const useUpdateRunning = (): [(values: any) => Promise<AxiosResponse>, boolean] => {
    const queryClient = useQueryClient();
    const history = useHistory();
    const mutation = useMutation(RunningService.update, {
        onSuccess: async (res) => {
            const running = res.data.data;
            queryClient.invalidateQueries({ queryKey: [key] });
            history.push(`/corridas/${running._id}`);
        },
        onError: async(error: any) => {
            const invalidBodyAttributes = error?.response?.data?.invalidBodyAttributes;
            if (invalidBodyAttributes?.length >= 0 && invalidBodyAttributes[0].reason === "is already in use") {
                NotifierService.showError(invalidBodyAttributes[0].name === 'name' && RunningMessages.NAME_ALREADY_IN_USE);
                return;
            }
            NotifierService.showError(RunningMessages.UPDATE_ERROR);
        }
    })
    return [mutation.mutateAsync, mutation.isLoading];
}

export const useRunnings = () => {
    const {name} = useQueryParams();
    const filters: any = deleteUndefinedProps({
        name: name || undefined,
    });

    const params: any = deleteUndefinedProps({
        filters: !ObjectUtils.isEmpty(filters) ? objectToQueryParam(filters) : undefined,
        sort: 'date',
    })

    const {data, isLoading} = useQuery([key, {filters}], () => RunningService.all(params));
    return [data || [], isLoading]
}

export const useSelectedRunning = (id: string) => {
    const {data, isLoading} = useQuery([key, id], () => {
        if (!id) return Promise.resolve(null)
        return RunningService.find(id)
    });
    return [data, isLoading]
}

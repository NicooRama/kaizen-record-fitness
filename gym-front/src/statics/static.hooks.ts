import {AxiosResponse} from "axios";
import {useMutation, useQuery, useQueryClient} from "react-query";
import {StaticType} from "./staticType.interface";
import {StaticTypeService} from "./staticType.service";
import {toast} from "react-toastify";
import {StaticTypeMessages} from "./staticType.messages";
import {StaticService} from "./static.service";
import {StaticMessages} from "./static.messages";
import {Static} from "./static.interfaces";
import {history} from "../shared/history";

const staticTypeQueryKey = 'staticTypes';

export const useStaticTypes = () => {
    const {data, isLoading} = useQuery(staticTypeQueryKey, StaticTypeService.all)
    return [data || [], isLoading];
}

export const useSaveStaticType = (): [(values: any) => Promise<AxiosResponse>, boolean] => {
    const queryClient = useQueryClient();
    const mutation = useMutation(StaticTypeService.create, {
        onSuccess: async (res) => {
            const staticType = res.data.data;
            queryClient.setQueryData(staticTypeQueryKey, (staticTypes: StaticType[] = []) => [...staticTypes, staticType])
            history.push(`/estaticos/${staticType._id}`)
        },
        onError: async (error: any) => {
            const invalidBodyAttributes = error?.response?.data?.invalidBodyAttributes;
            if (invalidBodyAttributes?.length >= 0 && invalidBodyAttributes[0].reason === "is already in use") {
                toast.error(invalidBodyAttributes[0].name === 'name' ? StaticTypeMessages.nameAlreadyInUse : StaticTypeMessages.accessorAlreadyInUse);
            }
        },
    });
    return [mutation.mutateAsync, mutation.isLoading];
}

export const useSaveStaticValue = (): [(values: any) => Promise<AxiosResponse>, boolean] => {
    const queryClient = useQueryClient();
    const mutation = useMutation(StaticService.create, {
        onSuccess: async (res, staticc: Static) => {
            queryClient.invalidateQueries([staticTypeQueryKey, staticc.type?._id]);
        },
        onError: async (error: any) => {
            const invalidBodyAttributes = error?.response?.data?.invalidBodyAttributes;
            if (invalidBodyAttributes?.length >= 0 && invalidBodyAttributes[0].reason === "is already in use") {
                toast.error(StaticMessages.nameAlreadyInUse);
            }
        },
    });
    return [mutation.mutateAsync, mutation.isLoading];
}

export const useRemoveStaticValue = (): [(staticc: Static) => Promise<AxiosResponse>, boolean] => {
    const queryClient = useQueryClient();
    const mutation = useMutation((staticc: Static) => StaticService.delete(staticc._id as string), {
        onSuccess: async (res, staticc: Static) => {
            queryClient.setQueryData([staticTypeQueryKey, staticc.type?._id], (staticType: any) => ({
                ...staticType,
                values: staticType?.values?.filter((value: Static) => value._id !== staticc._id)
            }))

        },
    });
    return [mutation.mutateAsync, mutation.isLoading];
}

export const useRemoveStaticType = (): [(id: string) => Promise<AxiosResponse>, boolean] => {
    const queryClient = useQueryClient()
    const mutation = useMutation(StaticTypeService.delete, {
        onSuccess: async (res, id) => {
            await queryClient.cancelQueries(staticTypeQueryKey)
            //para que se limpie si esta seleccionado
            queryClient.invalidateQueries([staticTypeQueryKey, id]);
            queryClient.setQueryData(staticTypeQueryKey, (response: StaticType[] = []) => response.filter(st => st._id !== id))
        },
    });
    return [mutation.mutateAsync, mutation.isLoading]
}

export const useSelectedStaticType = (id: string) => {
    const {data, isFetching} = useQuery([staticTypeQueryKey, id], () => {
        if (!id) return Promise.resolve(null)
        return StaticTypeService.find(id)
    });
    return [data, isFetching];
}

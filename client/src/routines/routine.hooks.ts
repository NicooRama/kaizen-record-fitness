import {useEffect} from "react";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useNavigate} from "react-router-dom";
import {RoutineService} from "./routine.service";
import {Routine} from "./routine.interface";
import {NotifierService} from "../shared/notifier.service";
import {RoutineMessages} from "./routine.messages";
import {duplicateRoutine, toRoutinePayload} from "./routineForm.utils";
import {removeQueryWhenUnused} from "../shared/queries.utils";

export const routinesQueryKey = 'routines';

const isNameInUse = (error: any) => error?.response?.data?.invalidBodyAttributes?.[0]?.reason === "is already in use";

export const useRoutines = (): [Routine[], boolean] => {
    const {data, isPending, isError} = useQuery({
        queryKey: [routinesQueryKey],
        queryFn: RoutineService.all,
    });

    useEffect(() => {
        if (isError) NotifierService.showError(RoutineMessages.LOAD_LIST_ERROR);
    }, [isError]);

    return [data || [], isPending];
}

/** La rutina, tomada primero del listado si ya está en caché. */
export const useRoutine = (id?: string): [Routine | undefined, boolean] => {
    const queryClient = useQueryClient();
    const {data, isPending} = useQuery({
        queryKey: [routinesQueryKey, id],
        queryFn: () => RoutineService.find(id as string),
        enabled: !!id,
        initialData: () => queryClient.getQueryData<Routine[]>([routinesQueryKey])?.find(routine => routine._id === id),
    });
    return [data, isPending && !!id];
}

/**
 * Guarda la rutina. Editar una del sistema no la modifica: crea una copia propia
 * con `baseId` apuntando a la original, igual que con los ejercicios.
 */
export const useSaveRoutine = (): [(routine: Routine) => Promise<unknown>, boolean] => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const mutation = useMutation({
        mutationFn: (routine: Routine) => {
            const payload = toRoutinePayload(routine);
            if (!payload._id) return RoutineService.create(payload);
            if (payload.userId) return RoutineService.update(payload);
            const {_id, userId, ...copy} = payload;
            return RoutineService.create({...copy, baseId: _id});
        },
        onSuccess: async (response) => {
            const saved = response.data.data;
            await queryClient.invalidateQueries({queryKey: [routinesQueryKey]});
            NotifierService.showSuccess(RoutineMessages.SAVE_SUCCESS);
            navigate(`/rutinas/${saved._id}`, {replace: true});
        },
        onError: (error: any) => {
            NotifierService.showError(isNameInUse(error) ? RoutineMessages.NAME_ALREADY_IN_USE : RoutineMessages.SAVE_ERROR);
        },
    });

    return [mutation.mutateAsync, mutation.isPending];
}

/** Crea una copia propia ("Copia de …") y abre su edición. */
export const useDuplicateRoutine = (): [(routine: Routine) => Promise<unknown>, boolean] => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const mutation = useMutation({
        mutationFn: (routine: Routine) => RoutineService.create(toRoutinePayload(duplicateRoutine(routine))),
        onSuccess: async (response) => {
            await queryClient.invalidateQueries({queryKey: [routinesQueryKey]});
            NotifierService.showSuccess(RoutineMessages.DUPLICATE_SUCCESS);
            navigate(`/rutinas/${response.data.data._id}/editar`);
        },
        onError: (error: any) => {
            NotifierService.showError(isNameInUse(error) ? RoutineMessages.NAME_ALREADY_IN_USE : RoutineMessages.DUPLICATE_ERROR);
        },
    });

    return [mutation.mutateAsync, mutation.isPending];
}

export const useRemoveRoutine = (): [(id: string) => Promise<unknown>, boolean] => {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: RoutineService.delete,
        onSuccess: (_, id) => {
            queryClient.setQueryData<Routine[]>([routinesQueryKey], (routines) => routines?.filter(routine => routine._id !== id));
            removeQueryWhenUnused(queryClient, [routinesQueryKey, id]);
            NotifierService.showSuccess(RoutineMessages.REMOVE_SUCCESS);
        },
        onError: () => {
            NotifierService.showError(RoutineMessages.REMOVE_ERROR);
        },
    });

    return [mutation.mutateAsync, mutation.isPending];
}

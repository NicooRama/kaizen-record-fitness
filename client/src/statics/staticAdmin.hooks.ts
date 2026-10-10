import {useCallback, useEffect, useRef, useState} from "react";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {StaticService} from "./static.service";
import {StaticTypeService} from "./staticType.service";
import {Static, StaticType} from "./static.interface";
import {staticsQueryKey} from "./static.hooks";
import {NotifierService} from "../shared/notifier.service";
import {StaticMessages} from "./static.messages";

const staticTypesQueryKey = 'staticTypes';

const isNameInUse = (error: any) => error?.response?.data?.invalidBodyAttributes?.[0]?.reason === "is already in use";
const isForbidden = (error: any) => error?.response?.status === 403;

const errorMessage = (error: any, fallback: string) =>
    isForbidden(error) ? StaticMessages.FORBIDDEN : isNameInUse(error) ? StaticMessages.NAME_ALREADY_IN_USE : fallback;

/** Todos los valores, sin agrupar: comparte la consulta con `useStatics`. */
export const useAllStatics = (): [Static[], boolean] => {
    const {data, isPending} = useQuery({queryKey: [staticsQueryKey], queryFn: () => StaticService.all()});
    return [data || [], isPending];
}

export const useStaticTypes = (): [StaticType[], boolean] => {
    const {data, isPending} = useQuery({queryKey: [staticTypesQueryKey], queryFn: StaticTypeService.all});
    return [data || [], isPending];
}

export const useCreateStaticType = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (staticType: StaticType) => StaticTypeService.create(staticType),
        onSuccess: () => queryClient.invalidateQueries({queryKey: [staticTypesQueryKey]}),
        onError: (error) => NotifierService.showError(errorMessage(error, StaticMessages.TYPE_SAVE_ERROR)),
    });
}

/** Renombrar un tipo cambia también la copia que guarda cada valor: se vuelven a pedir los dos. */
export const useUpdateStaticType = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (staticType: StaticType) => StaticTypeService.update(staticType),
        onSuccess: () => Promise.all([
            queryClient.invalidateQueries({queryKey: [staticTypesQueryKey]}),
            queryClient.invalidateQueries({queryKey: [staticsQueryKey]}),
        ]),
        onError: (error) => NotifierService.showError(errorMessage(error, StaticMessages.TYPE_SAVE_ERROR)),
    });
}

export const useCreateStatic = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (staticc: Static) => StaticService.create(staticc),
        onSuccess: () => queryClient.invalidateQueries({queryKey: [staticsQueryKey]}),
        onError: (error) => NotifierService.showError(errorMessage(error, StaticMessages.SAVE_ERROR)),
    });
}

/** Cuánto dura el "Deshacer" antes de borrar de verdad. */
export const UNDO_WINDOW_MS = 6000;

/**
 * Eliminar con "Deshacer". El valor desaparece de la lista al toque, pero el
 * DELETE se manda recién cuando vence la ventana (o al eliminar otro, o al salir
 * de la pantalla). Deshacer solo cancela: no hay que volver a crear el valor ni
 * se le cambia el id.
 */
export const useRemoveStaticWithUndo = () => {
    const queryClient = useQueryClient();
    const [pending, setPending] = useState<Static>();
    const pendingRef = useRef<Static>(undefined);
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

    const {mutate} = useMutation({
        mutationFn: (staticc: Static) => StaticService.delete(staticc._id as string),
        onSuccess: () => queryClient.invalidateQueries({queryKey: [staticsQueryKey]}),
        onError: (error) => {
            NotifierService.showError(errorMessage(error, StaticMessages.REMOVE_ERROR));
            queryClient.invalidateQueries({queryKey: [staticsQueryKey]});
        },
    });
    const commitRef = useRef(mutate);

    useEffect(() => {
        commitRef.current = mutate;
    }, [mutate]);

    const commit = useCallback(() => {
        clearTimeout(timer.current);
        const staticc = pendingRef.current;
        pendingRef.current = undefined;
        setPending(undefined);
        if (staticc) commitRef.current(staticc);
    }, []);

    const remove = useCallback((staticc: Static) => {
        commit();
        pendingRef.current = staticc;
        setPending(staticc);
        timer.current = setTimeout(commit, UNDO_WINDOW_MS);
    }, [commit]);

    const undo = useCallback(() => {
        clearTimeout(timer.current);
        pendingRef.current = undefined;
        setPending(undefined);
    }, []);

    // Al salir de la pantalla, lo pendiente se elimina igual.
    useEffect(() => () => {
        clearTimeout(timer.current);
        if (pendingRef.current) commitRef.current(pendingRef.current);
    }, []);

    return {pending, remove, undo};
}

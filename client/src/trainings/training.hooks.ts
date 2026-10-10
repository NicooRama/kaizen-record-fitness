import {useEffect} from "react";
import {useMutation, useQueries, useQuery, useQueryClient} from "@tanstack/react-query";
import {useNavigate} from "react-router-dom";
import {TrainingService} from "./training.service";
import {Training, TrainingDay, TrainingExerciseHistory} from "./training.interface";
import {NotifierService} from "../shared/notifier.service";
import {TrainingMessages} from "./training.messages";
import {addWeek} from "./training.utils";
import {trainingDayOutbox} from "./trainingDayOutbox";
import {SaveResult} from "./dayOutbox";
import {removeQueryWhenUnused} from "../shared/queries.utils";

/** Lo que trae el server con los días registrados sin conexión (que todavía no llegaron) encima. */
const withPendingDays = (training: Training) => trainingDayOutbox.apply(training);

export const trainingsQueryKey = 'trainings';

const isNameInUse = (error: any) => error?.response?.data?.invalidBodyAttributes?.[0]?.reason === "is already in use";

export const useTrainings = (): [Training[], boolean] => {
    const {data, isPending, isError} = useQuery({
        queryKey: [trainingsQueryKey],
        queryFn: async () => Promise.all((await TrainingService.all()).map(withPendingDays)),
    });

    useEffect(() => {
        if (isError) NotifierService.showError(TrainingMessages.LOAD_LIST_ERROR);
    }, [isError]);

    return [data || [], isPending];
}

/** El entrenamiento, tomado primero del listado si ya está en caché. */
export const useTraining = (id?: string): [Training | undefined, boolean] => {
    const queryClient = useQueryClient();
    const {data, isPending} = useQuery({
        queryKey: [trainingsQueryKey, id],
        queryFn: async () => withPendingDays(await TrainingService.find(id as string)),
        enabled: !!id,
        initialData: () => queryClient.getQueryData<Training[]>([trainingsQueryKey])?.find(training => training._id === id),
    });
    return [data, isPending && !!id];
}

export const useTrainingExerciseHistory = (exerciseId?: string): [TrainingExerciseHistory | null | undefined, boolean] => {
    const {data, isPending} = useQuery({
        queryKey: [trainingsQueryKey, 'exerciseHistory', exerciseId],
        queryFn: () => TrainingService.exerciseHistory(exerciseId as string),
        enabled: !!exerciseId,
    });
    return [data, isPending && !!exerciseId];
}

/** El historial de varios ejercicios a la vez (los de un día), indexado por id. */
export const useExerciseHistories = (exerciseIds: string[]): Record<string, TrainingExerciseHistory | null | undefined> => {
    const results = useQueries({
        queries: exerciseIds.map(id => ({
            queryKey: [trainingsQueryKey, 'exerciseHistory', id],
            queryFn: () => TrainingService.exerciseHistory(id),
        })),
    });
    return Object.fromEntries(exerciseIds.map((id, index) => [id, results[index]?.data]));
}

/** Reemplaza el entrenamiento en la caché (detalle y listado) sin volver a pedirlo. */
const setTrainingInCache = (queryClient: ReturnType<typeof useQueryClient>, training: Training) => {
    queryClient.setQueryData([trainingsQueryKey, training._id], training);
    queryClient.setQueryData<Training[]>([trainingsQueryKey], trainings => trainings?.map(item => item._id === training._id ? training : item));
};

export const useCreateTraining = (): [(training: Training) => Promise<unknown>, boolean] => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const mutation = useMutation({
        mutationFn: TrainingService.create,
        onSuccess: async (response) => {
            const created = response.data.data;
            await queryClient.invalidateQueries({queryKey: [trainingsQueryKey]});
            NotifierService.showSuccess(TrainingMessages.CREATE_SUCCESS);
            navigate(`/entrenamientos/${created._id}`, {replace: true});
        },
        onError: (error: any) => {
            NotifierService.showError(isNameInUse(error) ? TrainingMessages.NAME_ALREADY_IN_USE : TrainingMessages.CREATE_ERROR);
        },
    });

    return [mutation.mutateAsync, mutation.isPending];
}

/** Agrega una semana armada con la copia de la rutina del entrenamiento. */
export const useAddWeek = (): [(training: Training) => Promise<unknown>, boolean] => {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: (training: Training) => TrainingService.update(addWeek(training)),
        onSuccess: (response) => {
            setTrainingInCache(queryClient, response.data.data);
            NotifierService.showSuccess(TrainingMessages.ADD_WEEK_SUCCESS);
        },
        onError: () => NotifierService.showError(TrainingMessages.ADD_WEEK_ERROR),
    });

    return [mutation.mutateAsync, mutation.isPending];
}

/**
 * Guarda un día. Lo usa el autoguardado: actualiza la caché al toque (la
 * pantalla no espera a la red) y lo manda por la cola del dispositivo: sin
 * conexión devuelve `queued` y se manda solo cuando vuelve. Si el server lo
 * rechaza, avisa sin perder lo escrito.
 */
export const useSaveTrainingDay = (trainingId?: string) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({dayIndex, day}: { dayIndex: number, day: TrainingDay }): Promise<SaveResult> =>
            trainingDayOutbox.save(trainingId as string, dayIndex, day),
        onMutate: ({dayIndex, day}) => {
            const training = queryClient.getQueryData<Training>([trainingsQueryKey, trainingId]);
            if (training) {
                setTrainingInCache(queryClient, {
                    ...training,
                    updatedAt: new Date().toISOString(),
                    days: training.days.map((item, index) => index === dayIndex ? day : item),
                });
            }
        },
        onSuccess: (result) => {
            if (result === 'queued') return;
            // El historial de los ejercicios cambió: "la última vez" y el detalle de ejercicio lo vuelven a pedir.
            queryClient.invalidateQueries({queryKey: [trainingsQueryKey, 'exerciseHistory']});
        },
        onError: () => NotifierService.showError(TrainingMessages.SAVE_DAY_ERROR),
    });
}

export const useRemoveTraining = (): [(id: string) => Promise<unknown>, boolean] => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const mutation = useMutation({
        mutationFn: TrainingService.delete,
        onSuccess: (_, id) => {
            queryClient.setQueryData<Training[]>([trainingsQueryKey], trainings => trainings?.filter(training => training._id !== id));
            removeQueryWhenUnused(queryClient, [trainingsQueryKey, id]);
            NotifierService.showSuccess(TrainingMessages.REMOVE_SUCCESS);
            navigate('/entrenamientos', {replace: true});
        },
        onError: () => NotifierService.showError(TrainingMessages.REMOVE_ERROR),
    });

    return [mutation.mutateAsync, mutation.isPending];
}

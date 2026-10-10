import {useEffect} from "react";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useNavigate} from "react-router-dom";
import {ExerciseService} from "./exercise.service";
import {Exercise} from "./exercise.interface";
import {NotifierService} from "../shared/notifier.service";
import {ExerciseMessages} from "./exercise.messages";
import {removeQueryWhenUnused} from "../shared/queries.utils";

export const exercisesQueryKey = 'exercises';

const isNameInUse = (error: any) => {
    const invalidBodyAttributes = error?.response?.data?.invalidBodyAttributes;
    return invalidBodyAttributes?.[0]?.reason === "is already in use";
}

export const useExercises = (): [Exercise[], boolean] => {
    const {data, isPending, isError} = useQuery({
        queryKey: [exercisesQueryKey],
        queryFn: ExerciseService.all,
    });

    useEffect(() => {
        if (isError) NotifierService.showError(ExerciseMessages.LOAD_LIST_ERROR);
    }, [isError]);

    return [data || [], isPending];
}

/**
 * El ejercicio, tomado primero del listado si ya está en caché: así abrir el
 * detalle desde la grilla no muestra un esqueleto.
 */
export const useExercise = (id?: string): [Exercise | undefined, boolean] => {
    const queryClient = useQueryClient();
    const {data, isPending} = useQuery({
        queryKey: [exercisesQueryKey, id],
        queryFn: () => ExerciseService.find(id as string),
        enabled: !!id,
        initialData: () => queryClient.getQueryData<Exercise[]>([exercisesQueryKey])?.find(exercise => exercise._id === id),
    });
    return [data, isPending && !!id];
}

/**
 * Guarda el ejercicio. Editar uno del sistema no lo modifica: crea una copia
 * propia que apunta al original con `baseId`, igual que en el front anterior.
 */
export const useSaveExercise = (): [(exercise: Partial<Exercise>) => Promise<unknown>, boolean] => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const mutation = useMutation({
        mutationFn: (exercise: Partial<Exercise>) => {
            if (!exercise._id) return ExerciseService.create(exercise);
            if (exercise.userId) return ExerciseService.update(exercise);
            return ExerciseService.create({...exercise, baseId: exercise._id, _id: undefined, userId: undefined});
        },
        onSuccess: async (response) => {
            const saved = response.data.data;
            await queryClient.invalidateQueries({queryKey: [exercisesQueryKey]});
            NotifierService.showSuccess(ExerciseMessages.SAVE_SUCCESS);
            navigate(`/ejercicios/${saved._id}`, {replace: true});
        },
        onError: (error: any) => {
            NotifierService.showError(isNameInUse(error) ? ExerciseMessages.NAME_ALREADY_IN_USE : ExerciseMessages.SAVE_ERROR);
        },
    });

    return [mutation.mutateAsync, mutation.isPending];
}

export const useRemoveExercise = (): [(id: string) => Promise<unknown>, boolean] => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const mutation = useMutation({
        mutationFn: ExerciseService.delete,
        onSuccess: (_, id) => {
            // Se saca del listado en caché antes de navegar, así la grilla no lo
            // muestra un instante, y no se vuelve a pedir el detalle borrado.
            queryClient.setQueryData<Exercise[]>([exercisesQueryKey], (exercises) => exercises?.filter(exercise => exercise._id !== id));
            removeQueryWhenUnused(queryClient, [exercisesQueryKey, id]);
            NotifierService.showSuccess(ExerciseMessages.REMOVE_SUCCESS);
            navigate('/ejercicios', {replace: true});
        },
        onError: () => {
            NotifierService.showError(ExerciseMessages.REMOVE_ERROR);
        },
    });

    return [mutation.mutateAsync, mutation.isPending];
}

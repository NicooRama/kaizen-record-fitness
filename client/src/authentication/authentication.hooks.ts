import {useQuery} from "@tanstack/react-query";
import {useSyncExternalStore} from "react";
import {getSessionSnapshot, subscribeToSession} from "./authentication.storage";
import {MeService} from "./me.service";

export const useSession = () => useSyncExternalStore(subscribeToSession, getSessionSnapshot);

export const useUserData = () => useSession().user;

export const useLoggedIn = () => !!useSession().token;

/**
 * Si el usuario es admin. authapi no maneja roles: la lista de admins vive en el
 * server (`ADMIN_USER_IDS`), que es además quien valida cada escritura.
 * Devuelve `[isAdmin, loading]`.
 */
export const useIsAdmin = (): [boolean, boolean] => {
    const isLoggedIn = useLoggedIn();
    const userId = useUserData()?._id;
    const {data, isPending} = useQuery({
        queryKey: ['me', userId],
        queryFn: MeService.find,
        enabled: isLoggedIn,
        staleTime: Infinity,
    });
    return [!!data?.isAdmin, isLoggedIn && isPending];
};

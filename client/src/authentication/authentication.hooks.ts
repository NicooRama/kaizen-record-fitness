import {useMemo} from "react";
import {useQuery} from "@tanstack/react-query";
import {useAuth0} from "@auth0/auth0-react";
import {MeService} from "./me.service";

export interface SessionUser {
    /** El `sub` de Auth0: es el `userId` de lo que guarda el server. */
    _id: string;
    username: string;
}

export const useUserData = (): SessionUser | undefined => {
    const {user} = useAuth0();
    return useMemo(() => user?.sub ? {
        _id: user.sub,
        username: user.given_name || user.nickname || user.name || user.email || '',
    } : undefined, [user]);
};

export const useLoggedIn = () => {
    const {isAuthenticated, isLoading} = useAuth0();
    return isAuthenticated && !isLoading;
};

export const useIsAuthenticationLoading = () => useAuth0().isLoading;

/**
 * Si el usuario es admin. La lista de admins vive en el server
 * (`ADMIN_USER_IDS`, con los `sub` de Auth0), que es además quien valida cada
 * escritura. Devuelve `[isAdmin, loading]`.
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

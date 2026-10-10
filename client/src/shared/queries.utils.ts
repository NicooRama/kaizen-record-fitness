import {QueryClient, QueryKey} from "@tanstack/react-query";

/**
 * Saca del caché el detalle de algo que se acaba de borrar, pero recién cuando
 * ninguna pantalla lo está mirando. Si se saca con la pantalla de detalle
 * todavía montada (la navegación se aplica en el próximo render), la consulta
 * se vuelve a crear y pide al server algo que ya no existe.
 */
export const removeQueryWhenUnused = (queryClient: QueryClient, queryKey: QueryKey) => {
    const cache = queryClient.getQueryCache();
    const query = cache.find({queryKey, exact: true});
    if (!query) return;
    queryClient.cancelQueries({queryKey, exact: true}).catch(() => undefined);
    if (query.getObserversCount() === 0) {
        queryClient.removeQueries({queryKey, exact: true});
        return;
    }
    const unsubscribe = cache.subscribe(event => {
        if (event.query !== query || event.type !== 'observerRemoved' || query.getObserversCount() > 0) return;
        unsubscribe();
        queryClient.removeQueries({queryKey, exact: true});
    });
};

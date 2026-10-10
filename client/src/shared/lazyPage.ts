import {ComponentType, lazy} from "react";

/**
 * Una pantalla que se descarga recién cuando se navega a ella. Las pantallas
 * se exportan con nombre; `lazy` necesita un `default`.
 */
export const lazyPage = <K extends string, P extends object>(load: () => Promise<Record<K, ComponentType<P>>>, name: K) =>
    lazy(() => load().then(module => ({default: module[name]})));

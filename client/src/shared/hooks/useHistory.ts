import { useNavigate, useLocation } from "react-router-dom";

/**
 * Compatibility shim that emulates react-router v5's `useHistory()` API on top
 * of react-router v7's `useNavigate()` / `useLocation()`.
 *
 * It accepts both the string form (`history.push('/x')`) and the object form
 * (`history.push({ pathname, search, state })`), extracting `state` so it is
 * forwarded through the v7 navigation options instead of being embedded in the
 * location descriptor (a behavioural change between history v4 and v5).
 */
type To = string | { pathname?: string; search?: string; hash?: string; state?: any };

const split = (to: To, state?: any): [any, any] => {
    if (to && typeof to === "object") {
        const { state: embeddedState, ...path } = to;
        return [path, state ?? embeddedState];
    }
    return [to, state];
};

export const useHistory = () => {
    const navigate = useNavigate();
    const location = useLocation();

    return {
        location,
        push: (to: To, state?: any) => {
            const [path, resolvedState] = split(to, state);
            navigate(path, { state: resolvedState });
        },
        replace: (to: To, state?: any) => {
            const [path, resolvedState] = split(to, state);
            navigate(path, { replace: true, state: resolvedState });
        },
        goBack: () => navigate(-1),
        goForward: () => navigate(1),
        go: (delta: number) => navigate(delta),
    };
};

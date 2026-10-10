import {createBrowserHistory} from 'history';
import {basename} from "../basename";

/**
 * El history del `HistoryRouter`. Sirve para navegar desde fuera de React
 * (acciones de autenticación, callbacks de mutaciones).
 *
 * El router recibe `basename`, pero este objeto no lo conoce: un `push` directo
 * tiene que llevar el prefijo. Por eso fuera de React se navega con
 * `navigateTo`, que lo agrega; dentro de un componente, con `useHistory`.
 */
export const history = createBrowserHistory();

const withBasename = (path: string) => `${basename}${path.startsWith('/') ? path : `/${path}`}`;

export const navigateTo = (path: string, state?: unknown) => history.push(withBasename(path), state);

export const replaceTo = (path: string, state?: unknown) => history.replace(withBasename(path), state);

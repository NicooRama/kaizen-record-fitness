import './index.css';
import App from './App';
import {history} from "./shared/history";
import {unstable_HistoryRouter as HistoryRouter} from "react-router-dom";
import Modal from 'react-modal';
import {createRoot} from 'react-dom/client';
import {basename} from "./basename";
import {AuthProvider} from "./authentication/AuthProvider";
// Escucha temprano el aviso de "se puede instalar" del navegador.
import './pwa/install';

// Una pestaña abierta desde antes de una actualización puede pedir una pantalla
// cuyo archivo ya no existe (cada versión cambia los nombres). Se recarga una
// vez para tomar la versión nueva; si vuelve a fallar enseguida, no se insiste.
window.addEventListener('vite:preloadError', event => {
    const RELOADED_AT = 'kaizen-fitness:reloaded-at';
    try {
        const last = Number(sessionStorage.getItem(RELOADED_AT) || 0);
        if (Date.now() - last < 10000) return;
        sessionStorage.setItem(RELOADED_AT, String(Date.now()));
    } catch {
        // Sin sessionStorage se recarga igual.
    }
    event.preventDefault();
    window.location.reload();
});

Modal.setAppElement('#root');
const root = createRoot(document.getElementById('root') as HTMLElement);

root.render(
    <HistoryRouter history={history as any} basename={basename}>
        <AuthProvider>
            <App/>
        </AuthProvider>
    </HistoryRouter>
);

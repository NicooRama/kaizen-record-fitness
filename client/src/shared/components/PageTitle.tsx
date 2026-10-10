const APP_NAME = 'Kaizen Fitness';

/**
 * El título de la pestaña (y del historial, y de la app instalada al cambiar
 * de tarea): "Rutinas · Kaizen Fitness". React 19 sube el `<title>` al `<head>`
 * desde donde se renderice; sin título, queda el nombre de la app.
 */
export const PageTitle = ({title}: { title?: string | null }) => (
    <title>{title ? `${title} · ${APP_NAME}` : APP_NAME}</title>
);

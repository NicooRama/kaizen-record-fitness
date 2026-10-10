import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCloudArrowUp, faWifi} from "@fortawesome/free-solid-svg-icons";
import {useOnline} from "../shared/network";
import {usePendingDaysCount} from "../trainings/trainingDayOutbox";

const daysLabel = (count: number) => count === 1 ? '1 día registrado' : `${count} días registrados`;

/**
 * Una franja arriba de todo cuando no hay conexión o quedan días sin mandar:
 * qué se puede hacer y qué pasa con lo que se registra.
 */
export const OfflineBanner = () => {
    const online = useOnline();
    const pending = usePendingDaysCount();

    if (online && pending === 0) return null;

    const text = !online
        ? `Sin conexión · ves lo último que cargaste y lo que registres se guarda en este dispositivo${pending ? ` (${daysLabel(pending)} por enviar)` : ''}.`
        : `${daysLabel(pending)} sin conexión ${pending === 1 ? 'falta' : 'faltan'} enviar · se reintenta solo.`;

    return (
        <div role={'status'} className={'flex items-center gap-sm border-0 border-b border-solid border-warning-line bg-warning-soft text-xs text-warning-fg'}
             style={{padding: '8px 16px'}}>
            <FontAwesomeIcon icon={online ? faCloudArrowUp : faWifi} className={'flex-none'}/>
            <span className={'min-w-0'}>{text}</span>
        </div>
    );
};

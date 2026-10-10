import {ToastContainer} from "react-toastify";
import {SidebarProvider, toastContainerConfig} from "@consus/react-ui";
import {PersistQueryClientProvider} from '@tanstack/react-query-persist-client';
import {ErrorBoundary} from 'react-error-boundary';
import {Routes} from './routes';
import './shared/dateformat.spanish';
import {KaizenFitnessSidebar} from "./core/KaizenFitnessSidebar";
import {ErrorPage} from "./shared/components/ErrorPage/ErrorPage";
import {PERSIST_BUSTER, PERSIST_MAX_AGE, queryClient, queryPersister} from "./core/queryClient";
import {trainingDayOutbox, useDayOutboxSync} from "./trainings/trainingDayOutbox";
import {OfflineBanner} from "./pwa/OfflineBanner";

const persistOptions = {persister: queryPersister, maxAge: PERSIST_MAX_AGE, buster: PERSIST_BUSTER};

/**
 * Lo restaurado del dispositivo se muestra al toque, pero con `staleTime: Infinity`
 * no se volvería a pedir nunca: se marca como viejo y, si hay señal, se
 * actualiza. Después se manda la cola de días sin enviar.
 */
const onRestored = () => {
    queryClient.invalidateQueries().catch(() => undefined);
    trainingDayOutbox.sync().catch(() => undefined);
};

const DayOutboxSync = () => {
    useDayOutboxSync();
    return null;
};

function App() {
    return (
        <PersistQueryClientProvider client={queryClient} persistOptions={persistOptions}
                                    onSuccess={onRestored}>
            <ToastContainer {...toastContainerConfig as any} />
            <DayOutboxSync/>
            <SidebarProvider>
                <KaizenFitnessSidebar>
                    <OfflineBanner/>
                    <ErrorBoundary FallbackComponent={ErrorPage}>
                        <Routes/>
                    </ErrorBoundary>
                </KaizenFitnessSidebar>
            </SidebarProvider>
        </PersistQueryClientProvider>
    );
}

export default App;

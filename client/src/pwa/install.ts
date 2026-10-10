import {useSyncExternalStore} from "react";

/**
 * La instalación de la app. Chrome/Edge/Android avisan con
 * `beforeinstallprompt` que se puede instalar y dejan abrir su diálogo desde
 * un botón; Safari en iPhone no tiene ese evento y se instala a mano desde
 * Compartir. El evento llega una sola vez y temprano: se escucha al cargar el
 * módulo, no al montar la pantalla.
 */

interface BeforeInstallPromptEvent extends Event {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export interface InstallState {
    /** Ya se abre como app (o se acaba de instalar). */
    installed: boolean;
    /** El navegador deja abrir su diálogo de instalación. */
    canPrompt: boolean;
    /** iPhone/iPad: se instala desde Compartir → Agregar a inicio. */
    manualIos: boolean;
}

const isStandalone = () =>
    window.matchMedia?.('(display-mode: standalone)').matches || (navigator as any).standalone === true;

const isIos = () =>
    /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

let deferredPrompt: BeforeInstallPromptEvent | undefined;
let state: InstallState = {installed: false, canPrompt: false, manualIos: false};
const listeners = new Set<() => void>();

const update = () => {
    const installed = isStandalone() || state.installed;
    state = {installed, canPrompt: !installed && !!deferredPrompt, manualIos: !installed && isIos()};
    listeners.forEach(listener => listener());
};

if (typeof window !== 'undefined') {
    window.addEventListener('beforeinstallprompt', event => {
        // Sin esto Chrome muestra su propio cartel; la invitación es el ítem del menú.
        event.preventDefault();
        deferredPrompt = event as BeforeInstallPromptEvent;
        update();
    });
    window.addEventListener('appinstalled', () => {
        deferredPrompt = undefined;
        state = {...state, installed: true};
        update();
    });
    update();
}

/** Abre el diálogo del navegador. `true` si el usuario aceptó. */
export const promptInstall = async () => {
    if (!deferredPrompt) return false;
    const prompt = deferredPrompt;
    await prompt.prompt();
    const {outcome} = await prompt.userChoice;
    // El evento sirve una sola vez.
    deferredPrompt = undefined;
    if (outcome === 'accepted') state = {...state, installed: true};
    update();
    return outcome === 'accepted';
};

const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};

export const useInstallState = () => useSyncExternalStore(subscribe, () => state);

/** Si tiene sentido invitar a instalar: no está instalada y hay forma de hacerlo. */
export const useCanInstall = () => {
    const {canPrompt, manualIos} = useInstallState();
    return canPrompt || manualIos;
};

import '@testing-library/jest-dom';
import Modal from 'react-modal';

// Lo mismo que hace `main.tsx` con '#root': sin un app element, react-modal
// avisa por consola en cada test que abra un modal.
Modal.setAppElement(document.body);

import {TextDecoder, TextEncoder} from 'util';

global.TextEncoder = TextEncoder as any;
global.TextDecoder = TextDecoder as any;

// jsdom no implementa matchMedia, y sin esto cualquier componente que use
// `useIsMobile` rompe al montarse. El stub siempre da "no matchea": los tests
// corren en el layout de desktop salvo que uno lo pise a propósito.
window.matchMedia = window.matchMedia || ((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
}) as any);

global.IntersectionObserver = class IntersectionObserver {
    readonly root = null;
    readonly rootMargin = '';
    readonly thresholds = [0];
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords(): IntersectionObserverEntry[] { return []; }
} as any;

jest.mock("./src/core/config", () => ({
    config: {
        auth0: {domain: 'test.auth0.local', clientId: 'test-client', audience: 'https://test.api'},
    }
}))

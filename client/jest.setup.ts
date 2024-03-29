import '@testing-library/jest-dom/extend-expect';

import { TextDecoder, TextEncoder } from 'util';

global.TextEncoder = TextEncoder as any;
global.TextDecoder = TextDecoder as any;
jest.mock("./src/core/config", () => ({
    config: {
        authenticationApiUrl: 'localhost:8090'
    }
}))

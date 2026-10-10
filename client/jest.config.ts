export default {
    testEnvironment: "jsdom",
    transform: {
        "^.+\\.(t|j)sx?$": ["ts-jest", {
            tsconfig: {
                allowJs: true,
                esModuleInterop: true,
            },
            diagnostics: false,
        }],
    },
    // @consus packages ship a broken CommonJS build but a working ESM one; let
    // ts-jest transpile their ESM sources instead of loading the broken .cjs.
    transformIgnorePatterns: [
        "node_modules/(?!(@consus)/)",
    ],
    // `@consus/react-ui` lo resuelve este resolver y no el moduleNameMapper: a
    // react-forms le tiene que dar un shim distinto que al resto (ver el archivo).
    resolver: '<rootDir>/test/jest.resolver.cjs',
    moduleNameMapper: {
        "^@consus/react-forms$": "<rootDir>/node_modules/@consus/react-forms/dist/index.js",
        "react-dnd": "react-dnd-cjs",
        "react-dnd-html5-backend": "react-dnd-html5-backend-cjs",
        "dnd-core": "dnd-core-cjs",
        '\\.(gif|ttf|eot|svg|png|jpg|css|less|sass|scss)$': '<rootDir>/test/__mocks__/fileMock.js',
        '^@test/(.*)$': '<rootDir>/test/$1',
    },
    setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
}

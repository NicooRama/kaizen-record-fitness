export default {
    testEnvironment: "jsdom",
    transform: {
        "^.+\\.tsx?$": "ts-jest",
        "^.+\\.ts?$": "ts-jest"
    },
    moduleNameMapper: {
        '\\.(gif|ttf|eot|svg|png|jpg|css|less|sass|scss)$': '<rootDir>/test/__mocks__/fileMock.js',
        '^@test/(.*)$': '<rootDir>/test/$1',
        '^@authentication/(.*)$': '<rootDir>/src/authentication/$1',
        '^@contact/(.*)$': '<rootDir>/src/contact/$1',
        '^@core/(.*)$': '<rootDir>/src/core/$1',
        '^@discounts/(.*)$': '<rootDir>/src/discounts/$1',
        '^@groups/(.*)$': '<rootDir>/src/groups/$1',
        '^@paymentMethods/(.*)$': '<rootDir>/src/paymentMethods/$1',
        '^@products/(.*)$': '<rootDir>/src/products/$1',
        '^@profile/(.*)$': '<rootDir>/src/profile/$1',
        '^@shopProducts/(.*)$': '<rootDir>/src/shopProducts/$1',
        '^@shops/(.*)$': '<rootDir>/src/shops/$1',
        '^@units/(.*)$': '<rootDir>/src/units/$1',
        '^@utils/(.*)$': '<rootDir>/src/utils/$1',
    },
    setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
}

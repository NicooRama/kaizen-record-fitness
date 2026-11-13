module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  modulePathIgnorePatterns: ['<rootDir>/dist/'],
  // Los tests comparten la base `test` y vacían colecciones: en paralelo se pisan entre sí.
  maxWorkers: 1,
  setupFiles: ['<rootDir>/src/test/setup-env.ts'],
};

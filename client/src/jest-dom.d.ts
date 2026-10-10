// Registers @testing-library/jest-dom's custom matcher types (toBeInTheDocument, etc.)
// globally for tsc, since test files rely on them via jest.setup.ts rather than importing directly.
import '@testing-library/jest-dom';

/**
 * Lo que ve `@consus/react-forms` cuando importa `@consus/react-ui`.
 *
 * react-forms 5.0.0 se publicó contra react-ui 5.0.7 e importa componentes que
 * 5.0.8 borró. Este módulo reexporta 5.0.8 entero y le agrega esos componentes
 * desde `./index`. Lo conectan el plugin `consusReactFormsShim` de
 * `vite.config.ts` y `test/jest.resolver.cjs`; el resto de stockear sigue
 * importando `@consus/react-ui` directo.
 *
 * Cuando se publique un react-forms que no dependa de ellos, se borra este
 * archivo junto con el plugin y el resolver.
 */
export * from '@consus/react-ui';
export { Container, FlexContainer, GridContainer, CheckOptionsSlider, RadioOptionsSlider } from './index';
export { InteractiveRemoveButton, CheckOptionsSelector, OptionSelector, RadioButtonGroup } from './selectors';

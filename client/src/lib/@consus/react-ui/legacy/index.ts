/**
 * Componentes que @consus/react-ui borró en 5.0.8 (commit `267a62e` de consus-ui)
 * y que stockear sigue usando. Son copias de la versión 5.0.7; cuando una pantalla
 * se migre a los patrones de v5.1 (`AutoGrid`, `Card`/`CardSection`,
 * `PageHeaderBar`, `SearchField`, `MinusButton`…) su import de acá se va.
 *
 * Los estilos que necesitan están en `./legacy.css`, importado desde `src/index.css`.
 */
export * from './containers';
export * from './actions';
export * from './SearchInput';
export * from './options';
export * from './details';

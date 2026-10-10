// Interop shim for react-paginate, aliased in over the bare `react-paginate`
// specifier (see vite.config.ts / .storybook/main.ts).
//
// react-paginate ships a webpack UMD bundle whose `module.exports` is a webpack
// namespace object: `{ __esModule: true, default: PaginationBoxView }`.
// @consus/react-ui is `"type": "module"` and does `import ReactPaginate from
// "react-paginate"`, so Vite 8 applies Node's ESM→CJS interop (`__toESM(mod, 1)`),
// where `default` is the *whole* `module.exports`. The component ends up
// double-wrapped, and consus renders `<{__esModule, default} />` — React throws
// "Element type is invalid ... but got: object. Check the render method of
// `ForwardRef`" from inside PaginationBar.
//
// Importing the dist file by path keeps the alias from matching itself, and
// unwrapping until we reach the callable tolerates either interop, so this stays
// correct if Vite changes its mind.
import * as reactPaginate from 'react-paginate/dist/react-paginate.js';

let ReactPaginate = reactPaginate;
while (ReactPaginate && typeof ReactPaginate !== 'function' && ReactPaginate.default) {
    ReactPaginate = ReactPaginate.default;
}

if (typeof ReactPaginate !== 'function') {
    throw new Error('[react-paginate shim] no se pudo resolver el componente desde react-paginate');
}

export default ReactPaginate;

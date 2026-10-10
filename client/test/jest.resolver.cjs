const path = require('path');

const reactUi = path.resolve(__dirname, '../node_modules/@consus/react-ui/dist/index.js');
const reactFormsShim = path.resolve(__dirname, '../src/lib/@consus/react-ui/legacy/react-forms.shim.ts');
const insideReactForms = /[\\/]node_modules[\\/]@consus[\\/]react-forms[\\/]/;

/**
 * `@consus/react-ui` apunta al build ESM (el CJS está roto), salvo cuando lo
 * importa `@consus/react-forms`: ahí va al shim que le devuelve los componentes
 * que react-ui 5.0.8 borró. Es el mismo desvío que hace el plugin
 * `consusReactFormsShim` de `vite.config.ts`.
 */
module.exports = (request, options) => {
    if (request === '@consus/react-ui') {
        return insideReactForms.test(options.basedir) ? reactFormsShim : reactUi;
    }
    return options.defaultResolver(request, options);
};

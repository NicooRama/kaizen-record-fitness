import {defineConfig, type Plugin} from 'vite'
import {VitePWA, VitePWAOptions} from "vite-plugin-pwa";
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import {fileURLToPath} from 'node:url'

// La app se sirve bajo /fitness (server/src/app.ts y vercel.json). Tiene que
// coincidir con src/basename.ts.
const basename = '/fitness';

/**
 * PWA: instalable, abre sin conexión (el service worker guarda la app; los datos
 * los guarda React Query en IndexedDB) y se actualiza sola. Con `autoUpdate` la
 * versión nueva toma el control al toque pero no recarga la página: se ve en la
 * próxima apertura o recarga, nunca en medio de un registro.
 */
const manifestForPlugin: Partial<VitePWAOptions> = {
  registerType: "autoUpdate",
  injectRegister: "script-defer",
  includeAssets: ["favicon.ico", "apple-touch-icon.png", "robots.txt"],
  workbox: {
    // El bundle pesa más que los 2 MB por defecto: sin esto no se precachea y la app no abre offline.
    maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
    globPatterns: ["**/*.{js,css,html,ico,png,svg,woff,woff2}"],
    navigateFallback: "index.html",
    // La API nunca se responde con el index (ni desde el caché del service worker).
    navigateFallbackDenylist: [new RegExp(`^${basename}/api/`)],
    cleanupOutdatedCaches: true,
    clientsClaim: true,
    skipWaiting: true,
  },
  manifest: {
    id: `${basename}/`,
    name: "Kaizen Fitness",
    short_name: "Kaizen",
    description: "Registrá tus entrenamientos, rutinas y corridas.",
    lang: "es-AR",
    icons: [
      {src: "logo192.png", sizes: "192x192", type: "image/png", purpose: "any"},
      {src: "logo512.png", sizes: "512x512", type: "image/png", purpose: "any"},
      {src: "maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable"},
      {src: "maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable"},
    ],
    theme_color: "#ffffff",
    background_color: "#ffffff",
    display: "standalone",
    scope: `${basename}/`,
    start_url: `${basename}/`,
    orientation: "portrait",
    categories: ["health", "fitness", "sports"],
    shortcuts: [
      {name: "Entrenamientos", url: `${basename}/entrenamientos`, icons: [{src: "logo192.png", sizes: "192x192"}]},
      {name: "Nuevo entrenamiento", url: `${basename}/entrenamientos/nuevo`, icons: [{src: "logo192.png", sizes: "192x192"}]},
    ],
  },
};

// @consus/react-forms 5.0.0 importa de @consus/react-ui componentes que la 5.0.8
// borró. Solo para los imports que salen de react-forms, `@consus/react-ui`
// resuelve a un shim que reexporta la librería y agrega esos componentes. Un
// alias no alcanza porque aplicaría a todo el proyecto (y al propio shim).
// Copiado de stockear; se borra cuando se publique un react-forms que no los use.
const reactFormsShim = fileURLToPath(new URL('./src/lib/@consus/react-ui/legacy/react-forms.shim.ts', import.meta.url));
const consusReactFormsShim = (): Plugin => ({
  name: 'consus-react-forms-shim',
  enforce: 'pre',
  resolveId(source, importer) {
    if (source === '@consus/react-ui' && importer && /[\\/]node_modules[\\/]@consus[\\/]react-forms[\\/]/.test(importer)) {
      return reactFormsShim;
    }
    return null;
  },
});

// https://vitejs.dev/config/
export default defineConfig({
  base: `${basename}/`,
  plugins: [consusReactFormsShim(), react(), tailwindcss(), VitePWA(manifestForPlugin)],
  optimizeDeps: {
    // Si se pre-bundlea react-forms, su import de `@consus/react-ui` no pasa por
    // el shim. Sus dependencias CJS se piden a mano.
    exclude: ['@consus/react-forms'],
    include: ['validator', 'yup', 'formik', 'react-hook-form', 'date-fns'],
  },
  resolve: {
    // Anclados: un alias de string matchea por prefijo y reescribiría también los
    // imports internos de los shims.
    alias: [{
      find: /^react-paginate$/,
      replacement: fileURLToPath(new URL('./src/lib/react-paginate/react-paginate.shim.js', import.meta.url)),
    }, {
      find: /^prismjs$/,
      replacement: fileURLToPath(new URL('./src/lib/prismjs/prismjs.shim.js', import.meta.url)),
    }],
  },
  // El server sirve client/build (server/src/app.ts) y Vercel publica client/build.
  build: {
    outDir: './build',
  },
  server: {
    proxy: {
      [`${basename}/api`]: {
        target: "http://localhost:8090",
        changeOrigin: true,
        secure: false,
      }
    }
  },
})

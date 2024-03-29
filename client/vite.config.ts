import { defineConfig } from 'vite'
import {VitePWA, VitePWAOptions} from "vite-plugin-pwa";
import react from '@vitejs/plugin-react'

const basename = '/fitness';

const manifestForPlugin: Partial<VitePWAOptions> = {
  registerType: "prompt",
  includeAssets: ["favicon.ico", "apple-touch-icon.png", "masked-icon.svg"],
  manifest: {
    name: "Stockear",
    short_name: "Stockear",
    description: "Automate your personal stock and shoppings",
    icons: [
      {
        "src": "/icons/android-icon-36x36.png",
        "sizes": "36x36",
        "type": "image/png",
      },
      {
        "src": "/icons/android-icon-48x48.png",
        "sizes": "48x48",
        "type": "image/png",
      },
      {
        "src": "/icons/android-icon-72x72.png",
        "sizes": "72x72",
        "type": "image/png",
      },
      {
        "src": "/icons/android-icon-96x96.png",
        "sizes": "96x96",
        "type": "image/png",
      },
      {
        "src": "/icons/android-icon-144x144.png",
        "sizes": "144x144",
        "type": "image/png",
      },
      {
        "src": "/icons/android-icon-192x192.png",
        "sizes": "192x192",
        "type": "image/png",
      }
    ],
    theme_color: "#171717",
    background_color: "#e8ebf2",
    display: "standalone",
    scope: "/",
    start_url: "/",
    orientation: "portrait",
  },
};

// https://vitejs.dev/config/
export default defineConfig({
  base: `${basename}/`,
  plugins: [react(), VitePWA(manifestForPlugin)],
  build: {
    outDir: './build'
  },
  server: {
    proxy: {
      [`${basename}/api`]: {
        target: "http://localhost:4040",
        changeOrigin: true,
        secure: false,
      }
    }
  },
})

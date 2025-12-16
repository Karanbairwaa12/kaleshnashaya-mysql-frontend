import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from "@tailwindcss/vite"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss() ],
  server: {
    host: true,         // allow access via LAN
    port: 5173,         // optional
    strictPort: false,  // if port is busy, pick another
    hmr: {
      host: `local`, // your local IP (replace with `ipconfig getifaddr en0`)
      port: 5173,           // same as dev server port
    },
  },
})

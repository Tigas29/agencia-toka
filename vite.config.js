import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // O pré-render (scripts/prerender.mjs) lê o manifest para ligar o CSS e o chunk da home no HTML.
  build: { manifest: true },
})

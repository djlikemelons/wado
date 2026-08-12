import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' → läuft auf GitHub Pages, Netlify und direkt vom Dateisystem.
export default defineConfig({
  base: './',
  plugins: [react()],
})

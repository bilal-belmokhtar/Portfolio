import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' => chemins relatifs, fonctionne sur GitHub Pages
// (https://<user>.github.io/Portfolio/) comme sur un nom de domaine perso.
export default defineConfig({
  plugins: [react()],
  base: './',
})

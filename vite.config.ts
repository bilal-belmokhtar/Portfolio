import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Chemin de base du site : « /Portfolio/ » sur GitHub Pages
// (https://bilal-belmokhtar.github.io/Portfolio/). Avec un nom de domaine
// personnalisé, remplacez-le par « / » (et siteOrigin dans src/profile.ts).
export default defineConfig({
  plugins: [react()],
  base: '/Portfolio/',
})

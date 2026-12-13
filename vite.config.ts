import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Chemin de base du site : « / » sur le nom de domaine https://bilal-belmokhtar.fr
// (siteOrigin dans src/profile.ts). Sans nom de domaine, sur GitHub Pages, ce serait « /Portfolio/ ».
export default defineConfig({
  plugins: [react()],
  base: '/',
})

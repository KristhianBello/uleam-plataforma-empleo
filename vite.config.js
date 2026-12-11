import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base relativo: funciona en GitHub Pages (subruta) y en cualquier hosting estatico
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})

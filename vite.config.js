import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [vue({features: {optionsAPI: false;}}), tailwindcss()],
  // GitHub Pages serves the site from /<repo>/, not from the domain root.
  base: command === 'build' ? '/Clinica-veterinara/' : '/',
  server: {
    host: true
  }
}))

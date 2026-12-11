import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Сборка публикуется на GitHub Pages в подпапке /trekertrenirovok/.
  base: '/trekertrenirovok/',
  plugins: [react()],
})

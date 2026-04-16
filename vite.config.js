import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vercelではルート配信なので base: '/' に設定
export default defineConfig({
  plugins: [react()],
  base: '/',
})

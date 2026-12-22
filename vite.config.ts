import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    // jsdom simula el DOM del navegador dentro de Node
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
